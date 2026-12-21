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
      const raw = localStorage.getItem('matcha_coca_profiles_v2');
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

  cleanText(text, isVietnamese = true) {
    let out = String(text || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/[❓✨🎉💡🔊⭐☆✓✕→←]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (isVietnamese) {
      const callName = this.getActiveChildCallName();
      // Thay thế chữ "bé" đứng độc lập bằng tên bé (Coca / Matcha) để không bao giờ bị đọc thành "Bơ"
      out = out.replace(/(^|[\s,.;:!?()"'“”])bé(?=$|[\s,.;:!?()"'“”])/gi, `$1${callName}`);
    }
    return out;
  }

  speak(text, lang = 'vi-VN', customRate = null) {
    if (this.muted) return;
    const shortLang = lang.toLowerCase().startsWith('en') ? 'en' : 'vi';
    const clean = this.cleanText(text, shortLang === 'vi');
    if (!clean) return;

    this.stopSpeech();

    const rate = customRate !== null ? customRate : (shortLang === 'vi' ? 0.98 : 0.92);

    // Ưu tiên 1: Nếu chạy local server có /api/tts thì phát Neural MP3; trên Netlify dùng ngay Web Speech API chuẩn mượt
    if (!this.useLocalTtsProxy) {
      this.speakFallbackWebSpeech(clean, lang, rate);
      return;
    }
    try {
      const url = `./api/tts?lang=${shortLang}&text=${encodeURIComponent(clean)}`;
      const audio = new Audio(url);
      audio.playbackRate = Math.max(0.65, Math.min(1.25, rate));
      this.currentAudio = audio;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          this.useLocalTtsProxy = false;
          if (this.currentAudio === audio) {
            this.speakFallbackWebSpeech(clean, lang, rate);
          }
        });
      }
      audio.onerror = () => {
        this.useLocalTtsProxy = false;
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
