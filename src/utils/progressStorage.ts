import { StudentProgressState } from '../types/kinelab';

const STORAGE_KEY = 'kinelab_mepc203_progress_v1';

export function getDefaultProgress(): StudentProgressState {
  return {
    version: 1,
    completedTopics: [],
    completedLectures: [],
    completedSimulations: [],
    completedLabs: [],
    bookmarks: [],
    revisionList: [],
    quizScores: {},
    streakDays: 1,
    lastActiveDate: new Date().toISOString().slice(0, 10),
  };
}

export function loadProgress(): StudentProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    const base = getDefaultProgress();
    const today = new Date().toISOString().slice(0, 10);
    let streak = typeof parsed.streakDays === 'number' && parsed.streakDays >= 1 ? parsed.streakDays : 1;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const diffMs = Date.parse(today) - Date.parse(parsed.lastActiveDate);
      const diffDays = Math.round(diffMs / 86400000);
      streak = diffDays === 1 ? streak + 1 : diffDays > 1 ? 1 : streak;
    }
    return {
      ...base,
      ...parsed,
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      completedLectures: Array.isArray(parsed.completedLectures)
        ? parsed.completedLectures.filter((x): x is number => typeof x === 'number' && x >= 1 && x <= 45)
        : [],
      completedSimulations: Array.isArray(parsed.completedSimulations) ? parsed.completedSimulations : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      revisionList: Array.isArray(parsed.revisionList) ? parsed.revisionList : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      streakDays: streak,
      lastActiveDate: today,
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(state: StudentProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully in static mode
  }
}

export function toggleProgressItem(
  state: StudentProgressState,
  field: 'completedTopics' | 'completedSimulations' | 'completedLabs' | 'bookmarks' | 'revisionList',
  id: string
): StudentProgressState {
  const current = state[field];
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  const updated = { ...state, [field]: next, lastActiveDate: new Date().toISOString().slice(0, 10) };
  saveProgress(updated);
  return updated;
}

export function toggleLectureProgress(state: StudentProgressState, lectureNumber: number): StudentProgressState {
  const current = state.completedLectures ?? [];
  const exists = current.includes(lectureNumber);
  const next = exists
    ? current.filter((item) => item !== lectureNumber)
    : [...current, lectureNumber].sort((a, b) => a - b);
  const updated = { ...state, completedLectures: next, lastActiveDate: new Date().toISOString().slice(0, 10) };
  saveProgress(updated);
  return updated;
}

export function validateAndImportProgress(jsonString: string): { ok: true; state: StudentProgressState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonString) as Partial<StudentProgressState>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return { ok: false, error: 'Invalid KineLab progress file (expected version: 1).' };
    }
    const merged: StudentProgressState = {
      ...getDefaultProgress(),
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics.filter((x) => typeof x === 'string') : [],
      completedLectures: Array.isArray(parsed.completedLectures)
        ? parsed.completedLectures.filter((x): x is number => typeof x === 'number' && x >= 1 && x <= 45)
        : [],
      completedSimulations: Array.isArray(parsed.completedSimulations) ? parsed.completedSimulations.filter((x) => typeof x === 'string') : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs.filter((x) => typeof x === 'string') : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter((x) => typeof x === 'string') : [],
      revisionList: Array.isArray(parsed.revisionList) ? parsed.revisionList.filter((x) => typeof x === 'string') : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      streakDays: typeof parsed.streakDays === 'number' ? Math.max(1, parsed.streakDays) : 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
    };
    saveProgress(merged);
    return { ok: true, state: merged };
  } catch {
    return { ok: false, error: 'Could not parse JSON file. Ensure it is an exported KineLab progress backup.' };
  }
}
