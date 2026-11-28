import { Pose, PoseCollection } from '@/types/pose';
import { AIConfig } from '@/types/ai';

const FAVORITES_KEY = 'arpose_favorites';
const COLLECTIONS_KEY = 'arpose_collections';
const RECENT_POSES_KEY = 'arpose_recent';
const USER_PREFS_KEY = 'arpose_preferences';
const AI_CONFIG_KEY = 'arpose_ai_config';
const USER_POSES_KEY = 'arpose_user_poses';
const RECENT_SEARCHES_KEY = 'arpose_recent_searches';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  cameraTimer: 0 | 3 | 5 | 10;
  gridType: 'none' | 'ruleOfThirds' | 'goldenSpiral' | 'crosshair';
  ghostOpacity: number;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'light',
  cameraTimer: 3,
  gridType: 'ruleOfThirds',
  ghostOpacity: 0.35,
};

const DEFAULT_COLLECTIONS: PoseCollection[] = [
  {
    id: 'col-instagram-dp',
    name: 'Instagram DP',
    description: 'High-impact profile portraits and aesthetic closeups',
    poseIds: ['men-portrait-hand-to-chin', 'women-portrait-hair-tuck', 'women-casual-coffee-look'],
    createdAt: Date.now() - 100000,
    updatedAt: Date.now() - 100000,
    isCustom: false,
  },
  {
    id: 'col-black-outfit',
    name: 'Black Outfit',
    description: 'Monochrome and dark editorial silhouettes',
    poseIds: ['men-casual-pocket-lean', 'men-sitting-chair-profile', 'women-fashion-haute-silhouette'],
    createdAt: Date.now() - 200000,
    updatedAt: Date.now() - 200000,
    isCustom: false,
  },
  {
    id: 'col-travel-photos',
    name: 'Travel Photos',
    description: 'Scenic horizons, motion strides, and outdoor vistas',
    poseIds: ['men-travel-overlook-horizon', 'women-travel-coastal-wind', 'men-streetwear-crosswalk-stride'],
    createdAt: Date.now() - 300000,
    updatedAt: Date.now() - 300000,
    isCustom: false,
  },
  {
    id: 'col-traditional-looks',
    name: 'Traditional Looks',
    description: 'Heritage ethnic elegance and timeless drapery',
    poseIds: ['women-ethnic-saree-pallu-flow', 'men-traditional-kurta-stare'],
    createdAt: Date.now() - 400000,
    updatedAt: Date.now() - 400000,
    isCustom: false,
  }
];

// ---------------- FAVORITES ----------------
export function getSavedFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : ['men-casual-pocket-lean', 'women-casual-coffee-look'];
  } catch {
    return [];
  }
}

export function toggleFavoritePose(poseId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const current = getSavedFavorites();
    let updated: string[];
    let isNowFavorited = false;
    if (current.includes(poseId)) {
      updated = current.filter(id => id !== poseId);
      isNowFavorited = false;
    } else {
      updated = [poseId, ...current];
      isNowFavorited = true;
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('arpose-favorites-changed'));
    return isNowFavorited;
  } catch {
    return false;
  }
}

export function isPoseFavorited(poseId: string): boolean {
  return getSavedFavorites().includes(poseId);
}

// ---------------- COLLECTIONS ----------------
export function getSavedCollections(): PoseCollection[] {
  if (typeof window === 'undefined') return DEFAULT_COLLECTIONS;
  try {
    const raw = localStorage.getItem(COLLECTIONS_KEY);
    if (!raw) {
      localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(DEFAULT_COLLECTIONS));
      return DEFAULT_COLLECTIONS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_COLLECTIONS;
  }
}

export function saveCollections(collections: PoseCollection[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(collections));
    window.dispatchEvent(new Event('arpose-collections-changed'));
  } catch {
    // Ignore storage quota
  }
}

export function createCustomCollection(name: string, description: string = ''): PoseCollection {
  const current = getSavedCollections();
  const newCol: PoseCollection = {
    id: `col-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    name: name.trim(),
    description: description.trim(),
    poseIds: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    isCustom: true
  };
  saveCollections([newCol, ...current]);
  return newCol;
}

export function renameCollection(colId: string, newName: string): void {
  const current = getSavedCollections();
  const updated = current.map(col => {
    if (col.id === colId) {
      return { ...col, name: newName.trim(), updatedAt: Date.now() };
    }
    return col;
  });
  saveCollections(updated);
}

export function deleteCollection(colId: string): void {
  const current = getSavedCollections();
  const updated = current.filter(col => col.id !== colId);
  saveCollections(updated);
}

export function togglePoseInCollection(colId: string, poseId: string): boolean {
  const current = getSavedCollections();
  let inCollection = false;
  const updated = current.map(col => {
    if (col.id === colId) {
      const exists = col.poseIds.includes(poseId);
      inCollection = !exists;
      const nextPoseIds = exists
        ? col.poseIds.filter(id => id !== poseId)
        : [...col.poseIds, poseId];
      return { ...col, poseIds: nextPoseIds, updatedAt: Date.now() };
    }
    return col;
  });
  saveCollections(updated);
  return inCollection;
}

// ---------------- RECENT POSES ----------------
export function getRecentPoses(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RECENT_POSES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function recordRecentPose(poseId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getRecentPoses().filter(id => id !== poseId);
    const updated = [poseId, ...current].slice(0, 20); // Keep last 20
    localStorage.setItem(RECENT_POSES_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
}

// ---------------- PREFERENCES ----------------
export function getUserPreferences(): UserPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  try {
    const raw = localStorage.getItem(USER_PREFS_KEY);
    return raw ? { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) } : DEFAULT_PREFERENCES;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function saveUserPreferences(prefs: Partial<UserPreferences>): UserPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  try {
    const current = getUserPreferences();
    const updated = { ...current, ...prefs };
    localStorage.setItem(USER_PREFS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('arpose-preferences-changed'));
    return updated;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

// ---------------- AI CONFIG (BYOK) ----------------
export function getAIConfig(): AIConfig {
  if (typeof window === 'undefined') {
    return { provider: 'groq', apiKey: '', model: 'meta-llama/llama-4-scout-17b-16e-instruct' };
  }
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    if (!raw) {
      return { provider: 'groq', apiKey: '', model: 'meta-llama/llama-4-scout-17b-16e-instruct' };
    }
    const parsed = JSON.parse(raw);
    const deprecatedGroqModels = ['llama-3.2-11b-vision-preview', 'llama-3.2-90b-vision-preview'];
    if (deprecatedGroqModels.includes(parsed.model) || !parsed.model) {
      parsed.model = 'meta-llama/llama-4-scout-17b-16e-instruct';
      localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return { provider: 'groq', apiKey: '', model: 'meta-llama/llama-4-scout-17b-16e-instruct' };
  }
}

export function saveAIConfig(config: AIConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
    window.dispatchEvent(new Event('arpose-ai-config-changed'));
  } catch {
    // Ignore
  }
}

export function clearAIConfig(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AI_CONFIG_KEY);
    window.dispatchEvent(new Event('arpose-ai-config-changed'));
  } catch {
    // Ignore
  }
}

// ---------------- USER ATTACHED / CUSTOM POSES ----------------
export function getCustomUserPoses(): Pose[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(USER_POSES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomUserPose(pose: Pose): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const current = getCustomUserPoses().filter(p => p.id !== pose.id);
    const updated = [pose, ...current];
    localStorage.setItem(USER_POSES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('arpose-custom-poses-changed'));
    return true;
  } catch (err) {
    console.warn('localStorage quota pressure while saving custom pose, trimming oldest...', err);
    try {
      const current = getCustomUserPoses().filter(p => p.id !== pose.id).slice(0, 6);
      const updated = [pose, ...current];
      localStorage.setItem(USER_POSES_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event('arpose-custom-poses-changed'));
      return true;
    } catch {
      return false;
    }
  }
}

export function deleteCustomUserPose(poseId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getCustomUserPoses().filter(p => p.id !== poseId);
    localStorage.setItem(USER_POSES_KEY, JSON.stringify(current));
    window.dispatchEvent(new Event('arpose-custom-poses-changed'));
  } catch {
    // Ignore
  }
}

// ---------------- RECENT SEARCHES ----------------
export function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(query: string): void {
  if (typeof window === 'undefined') return;
  const clean = query.trim();
  if (!clean || clean.length < 2) return;
  try {
    const existing = getRecentSearches().filter(q => q.toLowerCase() !== clean.toLowerCase());
    const updated = [clean, ...existing].slice(0, 8);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('arpose-searches-changed'));
  } catch {
    // Ignore
  }
}

export function clearRecentSearches(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
    window.dispatchEvent(new Event('arpose-searches-changed'));
  } catch {
    // Ignore
  }
}

// ---------------- PORTABLE BACKUP (EXPORT / IMPORT) ----------------
export interface ArPoseBackupPayload {
  version: number;
  exportedAt: string;
  favorites: string[];
  collections: PoseCollection[];
  recentPoses: string[];
  preferences: UserPreferences;
  customPoses: Pose[];
}

export function exportUserBackup(): string {
  const payload: ArPoseBackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    favorites: getSavedFavorites(),
    collections: getSavedCollections(),
    recentPoses: getRecentPoses(),
    preferences: getUserPreferences(),
    customPoses: getCustomUserPoses(),
  };
  return JSON.stringify(payload, null, 2);
}

export function importUserBackup(jsonText: string): { success: boolean; message: string } {
  if (typeof window === 'undefined') {
    return { success: false, message: 'Cannot import outside browser context.' };
  }
  try {
    const parsed = JSON.parse(jsonText) as Partial<ArPoseBackupPayload>;
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid JSON structure');
    }

    if (Array.isArray(parsed.favorites)) {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(parsed.favorites));
      window.dispatchEvent(new Event('arpose-favorites-changed'));
    }
    if (Array.isArray(parsed.collections)) {
      saveCollections(parsed.collections);
    }
    if (Array.isArray(parsed.recentPoses)) {
      localStorage.setItem(RECENT_POSES_KEY, JSON.stringify(parsed.recentPoses));
    }
    if (parsed.preferences) {
      saveUserPreferences(parsed.preferences);
    }
    if (Array.isArray(parsed.customPoses)) {
      localStorage.setItem(USER_POSES_KEY, JSON.stringify(parsed.customPoses));
      window.dispatchEvent(new Event('arpose-custom-poses-changed'));
    }

    return { success: true, message: 'Backup restored seamlessly.' };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Invalid backup file.';
    return { success: false, message: msg };
  }
}
