// Hệ thống Âm thanh & Giọng đọc Chuẩn Tự Nhiên (Neural MP3 qua /api/tts + fallback Web Speech API)
// Giải quyết triệt để lỗi đọc sai thanh điệu tiếng Việt ("bé" -> "bớ") & lỗi tiếng Anh trên Brave/macOS

class SoundManager {
  constructor() {
    this.muted = false;
    this.ctx = null;
    this.currentAudio = null;
    this.voices = [];
    // Dùng /api/tts trên cả localhost (server.rb) và Netlify (Netlify Function), tự fallback Web Speech nếu offline
    this.useLocalTtsProxy = true;
    this.loadVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
  }

  loadVoices() {
    if (!('speechSynthesis' in window)) return;
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) this.voices = list;
  }

  pickBestVoice(lang = 'vi-VN') {
    if (!this.voices.length) this.loadVoices();
    const target = lang.toLowerCase();
    if (target.startsWith('vi')) {
      const vi = this.voices.filter(v => v.lang.toLowerCase().startsWith('vi'));
      return vi.find(v => /linh|hoaimy|google/i.test(v.name)) || vi[0] || null;
    }
    const en = this.voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    return en.find(v => /samantha|google us|aria|karen|daniel/i.test(v.name)) || en[0] || null;
  }

  stopSpeech() {
    this._seqId = (this._seqId || 0) + 1;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (e) {}
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  // Phát tuần tự nhiều đoạn song ngữ Việt–Anh (tự tách giọng en / vi chuẩn xác, hủy ngay khi bé bấm nút mới)
  speakSequence(segments = [], opts = {}) {
    if (this.muted || !Array.isArray(segments) || !segments.length) return;
    this.stopSpeech();
    const mySeq = this._seqId;
    const queue = segments
      .map(seg => {
        const shortLang = String(seg.lang || 'vi').toLowerCase().startsWith('en') ? 'en' : 'vi';
        const clean = this.cleanText(seg.text, shortLang === 'vi', Boolean(opts.keepOriginalBe || seg.keepOriginalBe));
        const rate = seg.rate !== undefined ? seg.rate : (shortLang === 'vi' ? 0.98 : 0.88);
        return clean ? { shortLang, fullLang: shortLang === 'en' ? 'en-US' : 'vi-VN', clean, rate } : null;
      })
      .filter(Boolean);

    if (!queue.length) return;

    const playNext = idx => {
      if (this.muted || mySeq !== this._seqId || idx >= queue.length) return;
      const item = queue[idx];
      const next = () => {
        if (this.muted || mySeq !== this._seqId) return;
        setTimeout(() => playNext(idx + 1), 110);
      };

      try {
        const url = `./api/tts?lang=${item.shortLang}&text=${encodeURIComponent(item.clean)}`;
        const audio = new Audio(url);
        audio.playbackRate = Math.max(0.65, Math.min(1.25, item.rate));
        this.currentAudio = audio;
        let advanced = false;
        const doneOnce = () => {
          if (advanced) return;
          advanced = true;
          next();
        };

        audio.onended = doneOnce;
        audio.onerror = () => {
          if (mySeq !== this._seqId || advanced) return;
          this._speakSeqFallback(item, doneOnce, mySeq);
        };
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (mySeq !== this._seqId || advanced) return;
            this._speakSeqFallback(item, doneOnce, mySeq);
          });
        }
      } catch (e) {
        this._speakSeqFallback(item, next, mySeq);
      }
    };

    playNext(0);
  }

  _speakSeqFallback(item, onDone, mySeq) {
    if (this.muted || mySeq !== this._seqId || !('speechSynthesis' in window)) {
      if (onDone) onDone();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(item.clean);
      const best = this.pickBestVoice(item.fullLang);
      if (best) {
        utter.voice = best;
        utter.lang = best.lang;
      } else {
        utter.lang = item.fullLang;
      }
      utter.pitch = 1.0;
      utter.rate = item.rate;
      utter.onend = () => { if (onDone) onDone(); };
      utter.onerror = () => { if (onDone) onDone(); };
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (onDone) onDone();
    }
  }

  initCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) this.stopSpeech();
    return this.muted;
  }

  getActiveChildCallName() {
    try {
      const sRaw = localStorage.getItem('matcha_coca_auth_session_v1') || sessionStorage.getItem('matcha_coca_auth_session_v1');
      const s = sRaw ? JSON.parse(sRaw) : null;
      const storeKey = (s && s.syncKey && s.syncKey !== 'mc_family_matcha_coca_cloud_v2')
        ? `matcha_coca_user_${s.syncKey}_v2`
        : 'matcha_coca_profiles_v2';
      const raw = localStorage.getItem(storeKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        const activeId = parsed.activeProfileId || 'coca';
        const prof = parsed.profiles && parsed.profiles[activeId] && parsed.profiles[activeId].profile;
        if (prof && prof.name) {
          const stripped = prof.name.replace(/^bé\s+/i, '').trim();
          if (stripped) return stripped;
        }
        return activeId === 'matcha' ? 'Matcha' : 'Coca';
      }
    } catch (e) {}
    return 'Coca';
  }

  // Đọc liền mạch: Câu hỏi + lần lượt các đáp án (Số 1..., Số 2..., Số 3...) cho bé Mầm non & Tiền tiểu học
  speakQuestionAndOptions(questionText, options = [], lang = 'vi-VN') {
    if (this.muted) return;
    const shortLang = String(lang || 'vi-VN').toLowerCase().startsWith('en') ? 'en' : 'vi';
    const segs = [];
    if (questionText) segs.push({ text: questionText, lang: shortLang });
    (Array.isArray(options) ? options : []).forEach((opt, idx) => {
      const label = typeof opt === 'string' ? opt : (opt && (opt.speak || opt.label || opt.text || opt.title)) || '';
      const clean = this.cleanText(label, true);
      if (!clean) return;
      const isPureEn = shortLang === 'en' && /^[a-zA-Z0-9\s'-]+$/.test(clean);
      if (isPureEn) {
        segs.push({ text: `Số ${idx + 1}`, lang: 'vi' });
        segs.push({ text: clean, lang: 'en', rate: 0.86 });
      } else {
        segs.push({ text: `Số ${idx + 1}: ${clean}`, lang: 'vi' });
      }
    });
    if (segs.length) this.speakSequence(segs);
  }

  cleanText(text, isVietnamese = true, keepOriginalBe = false) {
    let out = String(text || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/[❓✨🎉💡🔊⭐☆✓✕→←]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (isVietnamese && !keepOriginalBe) {
      const callName = this.getActiveChildCallName();
      // Thay thế chữ "bé" đứng độc lập bằng tên bé (Coca / Matcha) để không bao giờ bị đọc thành "Bơ"
      out = out.replace(/(^|[\s,.;:!?()"'“”])bé(?=$|[\s,.;:!?()"'“”])/gi, `$1${callName}`);
    }
    return out;
  }

  speak(text, lang = 'vi-VN', customRate = null, opts = {}) {
    if (this.muted) return;
    const shortLang = lang.toLowerCase().startsWith('en') ? 'en' : 'vi';
    const clean = this.cleanText(text, shortLang === 'vi', Boolean(opts && opts.keepOriginalBe));
    if (!clean) return;

    this.stopSpeech();

    const rate = customRate !== null ? customRate : (shortLang === 'vi' ? 0.98 : 0.92);

    // Ưu tiên 1: Phát giọng đọc Neural MP3 qua /api/tts (KHÔNG tắt vĩnh viễn khi gặp lỗi autoplay trước tương tác)
    try {
      const url = `./api/tts?lang=${shortLang}&text=${encodeURIComponent(clean)}`;
      const audio = new Audio(url);
      audio.playbackRate = Math.max(0.65, Math.min(1.25, rate));
      this.currentAudio = audio;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (this.currentAudio === audio) {
            this.speakFallbackWebSpeech(clean, lang, rate);
          }
        });
      }
      audio.onerror = () => {
        if (this.currentAudio === audio) {
          this.speakFallbackWebSpeech(clean, lang, rate);
        }
      };
    } catch (e) {
      this.speakFallbackWebSpeech(clean, lang, rate);
    }
  }

  speakFallbackWebSpeech(clean, lang, rate) {
    if (this.muted || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      const best = this.pickBestVoice(lang);
      if (best) {
        utter.voice = best;
        utter.lang = best.lang;
      } else {
        utter.lang = lang;
      }
      utter.pitch = 1.0;
      utter.rate = rate;
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  playTone(freq, duration = 0.14, type = 'sine', startTimeOffset = 0, volume = 0.14) {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + startTimeOffset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  playClick() { this.playTone(540, 0.055, 'sine', 0, 0.08); }

  playCorrect() {
    this.playTone(523.25, 0.12, 'triangle', 0, 0.16);
    this.playTone(659.25, 0.14, 'triangle', 0.09, 0.16);
    this.playTone(783.99, 0.22, 'triangle', 0.18, 0.18);
  }

  playWrong() {
    this.playTone(300, 0.13, 'sine', 0, 0.1);
    this.playTone(250, 0.16, 'sine', 0.11, 0.1);
  }

  playVictory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playTone(n, 0.22, 'triangle', i * 0.1, 0.18);
    });
  }
}

export const sound = new SoundManager();
