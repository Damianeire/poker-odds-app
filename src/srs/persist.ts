// localStorage persistence under one versioned key.

import { emptyState, importJson, exportJson, type ProgressState } from './store';

export const STORAGE_KEY = 'poker-odds-trainer:progress:v1';

export function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    return importJson(raw);
  } catch {
    return emptyState();
  }
}

/** Save progress. Returns false when storage is full or blocked, so the UI can say progress will not survive a reload. */
export function saveState(state: ProgressState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, exportJson(state));
    return true;
  } catch {
    return false;
  }
}
