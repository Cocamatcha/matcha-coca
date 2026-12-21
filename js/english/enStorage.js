// Lưu trữ cô lập cho từng cấp trong Lộ trình Tiếng Anh liên cấp
// Tuyệt đối KHÔNG đọc/ghi chung vào key cũ (be_hoc_vui_state_v1)

function defaultTrackProgress(trackId) {
  return {
    track_id: trackId,
    stars: 0,
    masteredVocabIds: [],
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
  } catch (e) {
    // Ignore storage quota errors
  }
}

export function awardTrackStars(storageKey, trackId, starsToAdd = 1, meta = {}) {
  const prog = loadTrackProgress(storageKey, trackId);
  prog.stars = (prog.stars || 0) + starsToAdd;

  if (meta.vocabId && !prog.masteredVocabIds.includes(meta.vocabId)) {
    prog.masteredVocabIds.push(meta.vocabId);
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
  return prog;
}
