'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  FolderPlus,
  Clock,
  Trash2,
  Edit2,
  Camera,
  Layers,
  ArrowRight,
  Check,
  X
} from 'lucide-react';
import { POSES_DATA } from '@/data/poses';
import { PoseCard } from '@/components/pose/PoseCard';
import { PoseGrid } from '@/components/pose/PoseGrid';
import {
  getSavedFavorites,
  getSavedCollections,
  getRecentPoses,
  createCustomCollection,
  renameCollection,
  deleteCollection
} from '@/utils/storage';
import { PoseCollection } from '@/types/pose';

export default function SavedPage() {
  const [activeTab, setActiveTab] = useState<'favorites' | 'collections' | 'recent'>('favorites');

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [collections, setCollections] = useState<PoseCollection[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  // Selected collection inside 'collections' tab
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);

  // Modal / inputs for creating or renaming collection
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [newCollectionDesc, setNewCollectionDesc] = useState('');

  const [editingCollectionId, setEditingCollectionId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const loadData = () => {
    const favs = getSavedFavorites();
    const cols = getSavedCollections();
    const recs = getRecentPoses();
    setFavoriteIds(favs);
    setCollections(cols);
    setRecentIds(recs);
    if (!activeCollectionId && cols.length > 0) {
      setActiveCollectionId(cols[0].id);
    }
  };

  useEffect(() => {
    loadData();

    const handleFav = () => setFavoriteIds(getSavedFavorites());
    const handleCol = () => setCollections(getSavedCollections());

    window.addEventListener('arpose-favorites-changed', handleFav);
    window.addEventListener('arpose-collections-changed', handleCol);

    return () => {
      window.removeEventListener('arpose-favorites-changed', handleFav);
      window.removeEventListener('arpose-collections-changed', handleCol);
    };
  }, []);

  const favoritePoses = POSES_DATA.filter((p) => favoriteIds.includes(p.id));
  const recentPoses = recentIds
    .map((id) => POSES_DATA.find((p) => p.id === id))
    .filter(Boolean) as typeof POSES_DATA;

  const currentCollection = collections.find((c) => c.id === activeCollectionId) || collections[0];
  const collectionPoses = currentCollection
    ? (currentCollection.poseIds
        .map((id) => POSES_DATA.find((p) => p.id === id))
        .filter(Boolean) as typeof POSES_DATA)
    : [];

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollectionName.trim()) return;
    const created = createCustomCollection(newCollectionName.trim(), newCollectionDesc.trim());
    setCollections(getSavedCollections());
    setActiveCollectionId(created.id);
    setNewCollectionName('');
    setNewCollectionDesc('');
    setIsCreateModalOpen(false);
  };

  const handleSaveRename = (colId: string) => {
    if (!editName.trim()) return;
    renameCollection(colId, editName.trim());
    setCollections(getSavedCollections());
    setEditingCollectionId(null);
  };

  const handleDeleteCol = (colId: string) => {
    if (confirm('Delete this collection?')) {
      deleteCollection(colId);
      const remaining = getSavedCollections();
      setCollections(remaining);
      if (activeCollectionId === colId) {
        setActiveCollectionId(remaining[0]?.id || null);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16 animate-fadeIn">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white">
            Saved Poses & Collections
          </h1>
          <p className="text-xs sm:text-sm text-medium-grey mt-0.5">
            Your personal photography moodboard and pose bookmarks stored locally on this device.
          </p>
        </div>

        {activeTab === 'collections' && (
          <button
            onClick={() => setIsCreateModalOpen(true)}
            type="button"
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-obsidian text-pure-white dark:bg-pure-white dark:text-obsidian text-xs font-medium hover:opacity-90 transition-opacity shadow-sm"
          >
            <FolderPlus className="w-4 h-4" />
            <span>New Collection</span>
          </button>
        )}
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-light-grey dark:border-brand-800 text-xs font-medium">
        <button
          onClick={() => setActiveTab('favorites')}
          type="button"
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'favorites'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Favourites ({favoritePoses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('collections')}
          type="button"
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'collections'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Collections ({collections.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('recent')}
          type="button"
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'recent'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Recently Viewed ({recentPoses.length})</span>
        </button>
      </div>

      {/* TAB 1: FAVORITES */}
      {activeTab === 'favorites' && (
        <div className="space-y-4">
          <PoseGrid
            poses={favoritePoses}
            emptyMessage="No poses saved to favourites yet. Click the bookmark icon on any pose to save it here."
          />
        </div>
      )}

      {/* TAB 2: COLLECTIONS */}
      {activeTab === 'collections' && (
        <div className="space-y-6">
          {/* Horizontal Collection Strip */}
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {collections.map((col) => {
              const isSelected = col.id === activeCollectionId;
              const isEditing = editingCollectionId === col.id;

              return (
                <div
                  key={col.id}
                  className={`flex-shrink-0 flex items-center gap-2 p-2.5 px-4 rounded-xl border transition-all ${
                    isSelected
                      ? 'border-obsidian bg-obsidian text-pure-white dark:border-pure-white dark:bg-pure-white dark:text-obsidian shadow-sm'
                      : 'border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/40 text-dark-grey dark:text-brand-300 hover:border-medium-grey'
                  }`}
                >
                  {isEditing ? (
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="px-2 py-0.5 text-xs rounded bg-white text-black border border-neutral-300 w-28"
                        autoFocus
                      />
                      <button
                        onClick={() => handleSaveRename(col.id)}
                        type="button"
                        className="p-1 hover:text-emerald-500"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setEditingCollectionId(null)}
                        type="button"
                        className="p-1 hover:text-red-500"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveCollectionId(col.id)}
                      className="text-left"
                    >
                      <span className="text-xs font-semibold block">{col.name}</span>
                      <span className="text-[10px] opacity-75 font-mono">
                        {col.poseIds.length} {col.poseIds.length === 1 ? 'pose' : 'poses'}
                      </span>
                    </button>
                  )}

                  {/* Actions for custom collections */}
                  {col.isCustom && !isEditing && (
                    <div className="flex items-center gap-1 ml-1 opacity-70 hover:opacity-100">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingCollectionId(col.id);
                          setEditName(col.name);
                        }}
                        className="p-1 hover:opacity-80"
                        title="Rename"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteCol(col.id);
                        }}
                        className="p-1 hover:text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Collection Description & Poses */}
          {currentCollection && (
            <div className="space-y-4 pt-2">
              <div className="flex items-baseline justify-between border-b border-light-grey/80 dark:border-brand-800 pb-3">
                <div>
                  <h3 className="text-lg font-semibold text-obsidian dark:text-pure-white">
                    {currentCollection.name}
                  </h3>
                  {currentCollection.description && (
                    <p className="text-xs text-medium-grey mt-0.5">
                      {currentCollection.description}
                    </p>
                  )}
                </div>
                <span className="text-xs font-mono text-medium-grey">
                  {collectionPoses.length} items
                </span>
              </div>

              <PoseGrid
                poses={collectionPoses}
                emptyMessage="This collection is empty. Open any pose and tap 'Collections' to add it."
              />
            </div>
          )}
        </div>
      )}

      {/* TAB 3: RECENTLY VIEWED */}
      {activeTab === 'recent' && (
        <div className="space-y-4">
          <PoseGrid
            poses={recentPoses}
            emptyMessage="No poses visited in this session yet."
          />
        </div>
      )}

      {/* Create Custom Collection Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 dark:bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-sm bg-white dark:bg-[#141414] border border-light-grey dark:border-brand-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-obsidian dark:text-pure-white">
                Create New Collection
              </h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                type="button"
                className="p-1 rounded text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCollection} className="space-y-3">
              <div>
                <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                  Collection Name
                </label>
                <input
                  type="text"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder="e.g. Saturday Rooftop Shoot"
                  className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white focus:outline-none focus:ring-1 focus:ring-obsidian"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  value={newCollectionDesc}
                  onChange={(e) => setNewCollectionDesc(e.target.value)}
                  placeholder="e.g. Poses with leather jacket & direct sunlight"
                  className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white focus:outline-none focus:ring-1 focus:ring-obsidian"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newCollectionName.trim()}
                  className="px-4 py-1.5 rounded-lg bg-obsidian text-pure-white dark:bg-pure-white dark:text-obsidian text-xs font-semibold disabled:opacity-50"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
