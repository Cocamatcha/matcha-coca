// Lưu trữ cô lập cho từng cấp trong Lộ trình Tiếng Anh liên cấp
// Tự động kích hoạt đồng bộ Cloud (mc-storage-dirty) và tặng thưởng Xu/Năng lượng nhẹ sang ví chính của bé
import { awardBonusRewards } from '../storage.js';

function defaultTrackProgress(trackId) {
  return {
    track_id: trackId,
    stars: 0,
    masteredVocabIds: [],
    favoriteVocabIds: [],
    completedPhonicsIds: [],
    completedPlanDays: [],
    completedUnitCodes: [],
    completedStories: [],
    completedGames: [],
    bestExamScore: null,
    updatedAt: null
  };
}

export function loadTrackProgress(storageKey, trackId) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return defaultTrackProgress(trackId);
    const parsed = JSON.parse(raw);
    return {
      ...defaultTrackProgress(trackId),
      ...parsed,
      masteredVocabIds: Array.isArray(parsed.masteredVocabIds) ? parsed.masteredVocabIds : [],
      favoriteVocabIds: Array.isArray(parsed.favoriteVocabIds) ? parsed.favoriteVocabIds : [],
      completedPhonicsIds: Array.isArray(parsed.completedPhonicsIds) ? parsed.completedPhonicsIds : [],
      completedPlanDays: Array.isArray(parsed.completedPlanDays) ? parsed.completedPlanDays : [],
      completedUnitCodes: Array.isArray(parsed.completedUnitCodes) ? parsed.completedUnitCodes : [],
      completedStories: Array.isArray(parsed.completedStories) ? parsed.completedStories : [],
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : []
    };
  } catch (e) {
    return defaultTrackProgress(trackId);
  }
}

export function saveTrackProgress(storageKey, progress) {
  try {
    progress.updatedAt = new Date().toISOString();
    localStorage.setItem(storageKey, JSON.stringify(progress));
    // Kích hoạt tự động đồng bộ Cloud ngay khi tiến độ Tiếng Anh thay đổi
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('mc-storage-dirty'));
    }
  } catch (e) {
    // Ignore storage quota errors
  }
}

export function toggleFavoriteVocab(storageKey, trackId, vocabId) {
  if (!vocabId) return loadTrackProgress(storageKey, trackId);
  const prog = loadTrackProgress(storageKey, trackId);
  const exists = prog.favoriteVocabIds.includes(vocabId);
  prog.favoriteVocabIds = exists
    ? prog.favoriteVocabIds.filter(id => id !== vocabId)
    : [...prog.favoriteVocabIds, vocabId];
  saveTrackProgress(storageKey, prog);
  return prog;
}

export function toggleMasteredVocab(storageKey, trackId, vocabId) {
  if (!vocabId) return loadTrackProgress(storageKey, trackId);
  const prog = loadTrackProgress(storageKey, trackId);
  const exists = prog.masteredVocabIds.includes(vocabId);
  prog.masteredVocabIds = exists
    ? prog.masteredVocabIds.filter(id => id !== vocabId)
    : [...prog.masteredVocabIds, vocabId];
  saveTrackProgress(storageKey, prog);
  return prog;
}

export function awardTrackStars(storageKey, trackId, starsToAdd = 1, meta = {}) {
  const prog = loadTrackProgress(storageKey, trackId);
  prog.stars = (prog.stars || 0) + starsToAdd;

  if (meta.vocabId && !prog.masteredVocabIds.includes(meta.vocabId)) {
    prog.masteredVocabIds.push(meta.vocabId);
  }
  if (meta.phonicsId && !prog.completedPhonicsIds.includes(meta.phonicsId)) {
    prog.completedPhonicsIds.push(meta.phonicsId);
  }
  if (meta.planDay && !prog.completedPlanDays.includes(meta.planDay)) {
    prog.completedPlanDays.push(meta.planDay);
  }
  if (meta.unitCode && !prog.completedUnitCodes.includes(meta.unitCode)) {
    prog.completedUnitCodes.push(meta.unitCode);
  }
  if (meta.storyId && !prog.completedStories.includes(meta.storyId)) {
    prog.completedStories.push(meta.storyId);
  }
  if (meta.gameId && !prog.completedGames.includes(meta.gameId)) {
    prog.completedGames.push(meta.gameId);
  }
  if (typeof meta.examScore === 'number') {
    prog.bestExamScore = prog.bestExamScore === null
      ? meta.examScore
      : Math.max(prog.bestExamScore, meta.examScore);
  }

  saveTrackProgress(storageKey, prog);

  // Cộng thưởng Xu đổi Sticker & Năng lượng nuôi thú sang ví chính của bé (không gộp bộ đếm sao/bài)
  try {
    if (starsToAdd > 0) {
      awardBonusRewards({
        coins: Math.min(12, starsToAdd * 3),
        energy: Math.min(6, Math.max(1, starsToAdd))
      });
    }
  } catch (e) {}

  return prog;
}
