/**
 * Local-First IndexedDB Storage for ArPose Studio Roll (Captured Photos)
 * Avoids the 5MB localStorage ceiling so users can save high-resolution
 * Color & B&W camera captures offline directly in the app.
 */

export interface StudioPhoto {
  id: string;
  colorDataUrl: string;
  bwDataUrl: string;
  mode: 'color' | 'bw';
  poseId?: string;
  poseTitle?: string;
  createdAt: number;
  favorite?: boolean;
  aiScore?: number;
}

const DB_NAME = 'arpose_studio_db';
const DB_VERSION = 1;
const STORE_NAME = 'captured_photos';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

export async function saveStudioPhoto(photo: StudioPhoto): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(photo);
    tx.oncomplete = () => {
      window.dispatchEvent(new Event('arpose-studio-roll-changed'));
      resolve();
    };
    tx.onerror = () => reject(tx.error || new Error('Failed to save studio photo'));
  });
}

export async function getStudioPhotos(): Promise<StudioPhoto[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const items = (req.result || []) as StudioPhoto[];
        items.sort((a, b) => b.createdAt - a.createdAt);
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function deleteStudioPhoto(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => {
      window.dispatchEvent(new Event('arpose-studio-roll-changed'));
      resolve();
    };
    tx.onerror = () => reject(tx.error);
  });
}

export async function toggleStudioPhotoFavorite(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(id);
    getReq.onsuccess = () => {
      const item = getReq.result as StudioPhoto | undefined;
      if (item) {
        item.favorite = !item.favorite;
        store.put(item);
      }
    };
    tx.oncomplete = () => {
      window.dispatchEvent(new Event('arpose-studio-roll-changed'));
      resolve();
    };
    tx.onerror = () => reject(tx.error);
  });
}

export async function clearStudioPhotos(): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => {
      window.dispatchEvent(new Event('arpose-studio-roll-changed'));
      resolve();
    };
    tx.onerror = () => reject(tx.error);
  });
}
