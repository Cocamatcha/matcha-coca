// Lưu trữ cô lập cho Module Phòng Luyện Thi & Lịch Thi (KHÔNG dùng chung khóa cũ)

export const ARENA_KEYS = {
  violympic: 'be_hoc_vui_arena.violympic.v1',
  trangnguyen: 'be_hoc_vui_arena.trangnguyen.v1',
  ioe: 'be_hoc_vui_arena.ioe.v1',
  schedule: 'be_hoc_vui_arena.schedule.v2'
};

function defaultCompState(compId) {
  return {
    compId,
    attempts: [], // { date, grade, score10, correct, total, durationSec }
    bestScore10: null,
    wrongBank: [] // Array of full question objects { id, grade, prompt, options, answerIndex, explanation, speak?, lang? }
  };
}

export function loadCompState(compId) {
  const key = ARENA_KEYS[compId];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultCompState(compId);
    const parsed = JSON.parse(raw);
    return {
      ...defaultCompState(compId),
      ...parsed,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      wrongBank: Array.isArray(parsed.wrongBank) ? parsed.wrongBank : []
    };
  } catch (e) {
    return defaultCompState(compId);
  }
}

export function saveCompState(compId, state) {
  const key = ARENA_KEYS[compId];
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch (e) {
    // Ignore quota errors
  }
}

export function recordArenaAttempt(compId, { grade, score10, correct, total, durationSec, wrongQuestions }) {
  const st = loadCompState(compId);
  st.attempts.unshift({
    date: new Date().toISOString(),
    grade,
    score10,
    correct,
    total,
    durationSec
  });
  st.attempts = st.attempts.slice(0, 20);
  st.bestScore10 = st.bestScore10 === null ? score10 : Math.max(st.bestScore10, score10);

  // Tự động đưa câu sai vào Kho câu sai (không trùng lặp theo id)
  (wrongQuestions || []).forEach(q => {
    if (!st.wrongBank.some(existing => existing.id === q.id)) {
      st.wrongBank.push({ ...q, grade });
    }
  });

  saveCompState(compId, st);
  return st;
}

export function removeFromWrongBank(compId, questionId) {
  const st = loadCompState(compId);
  st.wrongBank = st.wrongBank.filter(q => q.id !== questionId);
  saveCompState(compId, st);
  return st;
}

// ===== LỊCH THI ĐẾM NGƯỢC =====
function offsetDateISO(daysFromNow) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_SCHEDULE = [
  { id: 'sch-hk1-en', title: 'Thi HK1 Tiếng Anh – Lớp 2 (Thứ 2 tuần sau)', comp: 'HK1', date: '2026-12-28', icon: '🇬🇧' },
  { id: 'sch-hk1-mv', title: 'Thi HK1 Toán & Tiếng Việt – Lớp 2', comp: 'HK1', date: '2027-01-06', icon: '🎯' },
  { id: 'sch-vio', title: 'Violympic Toán – Vòng Trường', comp: 'violympic', date: '2027-01-12', icon: '🧮' },
  { id: 'sch-tn', title: 'Trạng Nguyên Tiếng Việt – Sơ khảo', comp: 'trangnguyen', date: '2027-01-18', icon: '📜' },
  { id: 'sch-ioe', title: 'IOE Tiếng Anh – Vòng Tự luyện / Trường', comp: 'ioe', date: '2027-01-25', icon: '🇬🇧' }
];

export function loadSchedule() {
  try {
    const raw = localStorage.getItem(ARENA_KEYS.schedule);
    if (!raw) return [...DEFAULT_SCHEDULE];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_SCHEDULE];
  } catch (e) {
    return [...DEFAULT_SCHEDULE];
  }
}

export function saveSchedule(list) {
  try {
    localStorage.setItem(ARENA_KEYS.schedule, JSON.stringify(list));
  } catch (e) {
    // Ignore
  }
}

export function addScheduleItem(title, date, icon = '📅') {
  const list = loadSchedule();
  list.push({ id: 'sch-' + Date.now(), title: title.trim(), comp: 'custom', date, icon });
  list.sort((a, b) => a.date.localeCompare(b.date));
  saveSchedule(list);
  return list;
}

export function deleteScheduleItem(id) {
  const list = loadSchedule().filter(x => x.id !== id);
  saveSchedule(list);
  return list;
}

export function getDaysRemaining(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + 'T00:00:00');
  const diffMs = target - today;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}
