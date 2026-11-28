'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bookmark,
  FolderPlus,
  Clock,
  Trash2,
  Edit2,
  Camera,
  Layers,
  Sparkles,
  Upload,
  ImagePlus,
  Check,
  X,
  Download,
  Image as ImageIcon,
  Heart
} from 'lucide-react';
import { POSES_DATA } from '@/data/poses';
import { PoseCard } from '@/components/pose/PoseCard';
import { PoseGrid } from '@/components/pose/PoseGrid';
import { UploadPoseModal } from '@/components/pose/UploadPoseModal';
import {
  getSavedFavorites,
  getSavedCollections,
  getRecentPoses,
  getCustomUserPoses,
  deleteCustomUserPose,
  createCustomCollection,
  renameCollection,
  deleteCollection,
  togglePoseInCollection
} from '@/utils/storage';
import {
  StudioPhoto,
  getStudioPhotos,
  deleteStudioPhoto,
  toggleStudioPhotoFavorite
} from '@/utils/galleryStorage';
import { Pose, PoseCollection } from '@/types/pose';

export default function SavedPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'favorites' | 'studio' | 'collections' | 'custom' | 'recent'>('favorites');

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [collections, setCollections] = useState<PoseCollection[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [customPoses, setCustomPoses] = useState<Pose[]>([]);
  const [studioPhotos, setStudioPhotos] = useState<StudioPhoto[]>([]);
  const [studioFilterMode, setStudioFilterMode] = useState<'color' | 'bw'>('color');

  // Selected collection inside 'collections' tab
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);

  // Modal / inputs for creating or renaming collection
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [newCollectionDesc, setNewCollectionDesc] = useState('');

  const [editingCollectionId, setEditingCollectionId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  // Upload Pose Modal
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const loadData = async () => {
    const favs = getSavedFavorites();
    const cols = getSavedCollections();
    const recs = getRecentPoses();
    const customs = getCustomUserPoses();
    const photos = await getStudioPhotos();
    setFavoriteIds(favs);
    setCollections(cols);
    setRecentIds(recs);
    setCustomPoses(customs);
    setStudioPhotos(photos);
    if (!activeCollectionId && cols.length > 0) {
      setActiveCollectionId(cols[0].id);
    }
  };

  useEffect(() => {
    loadData();

    const handleFav = () => setFavoriteIds(getSavedFavorites());
    const handleCol = () => setCollections(getSavedCollections());
    const handleCustom = () => setCustomPoses(getCustomUserPoses());
    const handleStudio = async () => setStudioPhotos(await getStudioPhotos());

    window.addEventListener('arpose-favorites-changed', handleFav);
    window.addEventListener('arpose-collections-changed', handleCol);
    window.addEventListener('arpose-custom-poses-changed', handleCustom);
    window.addEventListener('arpose-studio-roll-changed', handleStudio);

    return () => {
      window.removeEventListener('arpose-favorites-changed', handleFav);
      window.removeEventListener('arpose-collections-changed', handleCol);
      window.removeEventListener('arpose-custom-poses-changed', handleCustom);
      window.removeEventListener('arpose-studio-roll-changed', handleStudio);
    };
  }, []);

  const allAvailablePoses = [...customPoses, ...POSES_DATA];

  const favoritePoses = allAvailablePoses.filter((p) => favoriteIds.includes(p.id));
  const recentPoses = recentIds
    .map((id) => allAvailablePoses.find((p) => p.id === id))
    .filter(Boolean) as Pose[];

  const currentCollection = collections.find((c) => c.id === activeCollectionId) || collections[0];
  const collectionPoses = currentCollection
    ? (currentCollection.poseIds
        .map((id) => allAvailablePoses.find((p) => p.id === id))
        .filter(Boolean) as Pose[])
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

  const handleDeleteCustomPose = (poseId: string) => {
    if (confirm('Delete this attached custom pose from your device?')) {
      deleteCustomUserPose(poseId);
      setCustomPoses(getCustomUserPoses());
    }
  };

  const handleDownloadStudioPhoto = (photo: StudioPhoto) => {
    const src = studioFilterMode === 'bw' ? photo.bwDataUrl : photo.colorDataUrl;
    const link = document.createElement('a');
    link.href = src;
    link.download = `arpose-studio-${photo.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAnalyzeStudioPhoto = (photo: StudioPhoto) => {
    const src = studioFilterMode === 'bw' ? photo.bwDataUrl : photo.colorDataUrl;
    sessionStorage.setItem('arpose_pending_photo_analysis', src);
    router.push('/assistant?mode=analysis');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16 animate-fadeIn">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white">
            Saved Poses & Studio Roll
          </h1>
          <p className="text-xs sm:text-sm text-medium-grey mt-0.5">
            Personal moodboards, captured studio shots, custom AI uploads, and pose bookmarks stored locally.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            type="button"
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-medium hover:opacity-90 transition-opacity shadow-sm"
          >
            <ImagePlus className="w-4 h-4" />
            <span>Attach Pose (+ AI)</span>
          </button>

          {activeTab === 'collections' && (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              type="button"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 text-obsidian dark:text-pure-white text-xs font-medium hover:bg-light-grey dark:hover:bg-brand-800 transition-colors shadow-sm"
            >
              <FolderPlus className="w-4 h-4" />
              <span>New Collection</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-light-grey dark:border-brand-800 text-xs font-medium overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('favorites')}
          type="button"
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'favorites'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Favourites ({favoritePoses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('studio')}
          type="button"
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'studio'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Studio Roll ({studioPhotos.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('custom')}
          type="button"
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'custom'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>My Uploads ({customPoses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('collections')}
          type="button"
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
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
          className={`pb-3 px-4 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'recent'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Recent ({recentPoses.length})</span>
        </button>
      </div>

      {/* TAB 1: FAVORITES */}
      {activeTab === 'favorites' && (
        <PoseGrid
          poses={favoritePoses}
          emptyMessage="No poses saved to favourites yet. Click the bookmark icon on any pose to save it here."
        />
      )}

      {/* TAB 2: STUDIO ROLL (CAPTURED SHOTS IN INDEXEDDB) */}
      {activeTab === 'studio' && (
        <div className="space-y-4">
          {studioPhotos.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-2xl border-2 border-dashed border-light-grey dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/20 max-w-md mx-auto space-y-3">
              <div className="w-12 h-12 rounded-full bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 flex items-center justify-center mx-auto text-obsidian dark:text-pure-white">
                <Camera className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-obsidian dark:text-pure-white">
                Studio Roll is Empty
              </h3>
              <p className="text-xs text-medium-grey">
                Capture shots in the Camera Guide and tap &ldquo;Save to Studio Roll&rdquo; to store them offline in Color & B&amp;W.
              </p>
              <Link
                href="/camera"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-semibold shadow-sm"
              >
                <Camera className="w-4 h-4" />
                <span>Launch Camera Guide</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-medium-grey">
                  {studioPhotos.length} offline captured photographs (Color + B&amp;W pairs)
                </span>
                <div className="inline-flex p-0.5 rounded-lg bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setStudioFilterMode('color')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      studioFilterMode === 'color'
                        ? 'bg-obsidian text-white dark:bg-pure-white dark:text-obsidian font-semibold'
                        : 'text-medium-grey'
                    }`}
                  >
                    Color
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioFilterMode('bw')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      studioFilterMode === 'bw'
                        ? 'bg-obsidian text-white dark:bg-pure-white dark:text-obsidian font-semibold'
                        : 'text-medium-grey'
                    }`}
                  >
                    Monochrome B&amp;W
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {studioPhotos.map((shot) => {
                  const activeSrc = studioFilterMode === 'bw' ? shot.bwDataUrl : shot.colorDataUrl;
                  return (
                    <div
                      key={shot.id}
                      className="rounded-xl overflow-hidden border border-light-grey/80 dark:border-brand-800 bg-white dark:bg-[#151515] shadow-sm flex flex-col"
                    >
                      <div className="relative aspect-[3/4] bg-black overflow-hidden">
                        <img
                          src={activeSrc}
                          alt={shot.poseTitle || 'Studio capture'}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={async () => {
                            await toggleStudioPhotoFavorite(shot.id);
                          }}
                          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-black/60 text-white hover:bg-black/85 backdrop-blur-md"
                          aria-label="Favorite shot"
                        >
                          <Heart className={`w-3.5 h-3.5 ${shot.favorite ? 'fill-white text-white' : 'text-white'}`} />
                        </button>
                      </div>

                      <div className="p-3 space-y-2.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-obsidian dark:text-pure-white truncate max-w-[180px]">
                            {shot.poseTitle || 'Studio Capture'}
                          </span>
                          <span className="font-mono text-[10px] text-medium-grey">
                            {new Date(shot.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDownloadStudioPhoto(shot)}
                            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-[11px] font-medium hover:opacity-90"
                          >
                            <Download className="w-3 h-3" />
                            <span>Save JPG</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAnalyzeStudioPhoto(shot)}
                            className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white text-[11px] font-medium hover:bg-light-grey dark:hover:bg-brand-800"
                          >
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            <span>AI Critique</span>
                          </button>

                          <button
                            type="button"
                            onClick={async () => {
                              if (confirm('Delete this captured photo?')) {
                                await deleteStudioPhoto(shot.id);
                              }
                            }}
                            className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: MY UPLOADS / CUSTOM POSES */}
      {activeTab === 'custom' && (
        <div className="space-y-4">
          {customPoses.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-2xl border-2 border-dashed border-light-grey dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/20 max-w-md mx-auto space-y-3">
              <div className="w-12 h-12 rounded-full bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 flex items-center justify-center mx-auto text-obsidian dark:text-pure-white">
                <Upload className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-obsidian dark:text-pure-white">
                No Custom Poses Attached Yet
              </h3>
              <p className="text-xs text-medium-grey">
                Attach any photo from your phone or Pinterest. Our AI breaks down posture, angles, and lighting, and lets you overlay it in camera.
              </p>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-semibold shadow-sm"
              >
                <ImagePlus className="w-4 h-4" />
                <span>Attach Pose Now</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-medium-grey">
                <span>{customPoses.length} custom poses stored locally on this device</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {customPoses.map((p) => (
                  <div key={p.id} className="relative group">
                    <PoseCard pose={p} />
                    <button
                      type="button"
                      onClick={() => handleDeleteCustomPose(p.id)}
                      className="absolute top-2 left-2 z-20 p-1.5 rounded-full bg-red-600/90 text-white shadow-md hover:bg-red-700 transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                      title="Delete attached pose"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: COLLECTIONS */}
      {activeTab === 'collections' && (
        <div className="space-y-6">
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {collections.map((col) => {
              const isSelected = col.id === activeCollectionId;
              const isEditing = editingCollectionId === col.id;

              return (
                <div
                  key={col.id}
                  className={`flex-shrink-0 flex items-center gap-2 p-2.5 px-4 rounded-xl border transition-all ${
                    isSelected
                      ? 'border-obsidian bg-obsidian text-white dark:border-pure-white dark:bg-pure-white dark:text-obsidian shadow-sm'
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

              {collectionPoses.length === 0 ? (
                <PoseGrid
                  poses={[]}
                  emptyMessage="This collection is empty. Open any pose and tap 'Collections' to add it."
                />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                  {collectionPoses.map((p, idx) => (
                    <div key={p.id} className="relative group">
                      <PoseCard pose={p} priority={idx < 4} />
                      <button
                        type="button"
                        onClick={() => {
                          togglePoseInCollection(currentCollection.id, p.id);
                          setCollections(getSavedCollections());
                        }}
                        className="absolute top-2.5 left-2.5 z-20 px-2 py-0.5 rounded-full bg-black/75 text-white text-[9px] font-mono uppercase opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-600 transition-all"
                        title="Remove from collection"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: RECENTLY VIEWED */}
      {activeTab === 'recent' && (
        <PoseGrid
          poses={recentPoses}
          emptyMessage="No poses visited in this session yet."
        />
      )}

      {/* Create Custom Collection Modal */}
      {isCreateModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCreateModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 dark:bg-black/80 backdrop-blur-md animate-fadeIn"
        >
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
                  className="px-4 py-1.5 rounded-lg bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-semibold disabled:opacity-50"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Custom Pose Modal */}
      <UploadPoseModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onPoseCreated={(newPose) => {
          setCustomPoses((prev) => [newPose, ...prev]);
          setActiveTab('custom');
        }}
      />
    </div>
  );
}
