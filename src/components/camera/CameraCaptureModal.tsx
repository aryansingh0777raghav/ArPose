'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, RotateCcw, Sparkles, X, Check, Share2, BookmarkPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { saveStudioPhoto } from '@/utils/galleryStorage';

interface CameraCaptureModalProps {
  isOpen: boolean;
  photoUrl: string | null;
  bwPhotoUrl?: string | null;
  initialMode?: 'color' | 'bw';
  poseId?: string;
  poseTitle?: string;
  onRetake: () => void;
  onClose: () => void;
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  photoUrl,
  bwPhotoUrl,
  initialMode = 'color',
  poseId,
  poseTitle,
  onRetake,
  onClose,
}) => {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [savedToStudio, setSavedToStudio] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'color' | 'bw'>(initialMode);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setActiveFilter(initialMode);
      setDownloaded(false);
      setSavedToStudio(false);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !photoUrl || !mounted) return null;

  const currentPhoto = activeFilter === 'bw' && bwPhotoUrl ? bwPhotoUrl : photoUrl;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentPhoto;
    link.download = `arpose-${activeFilter}-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const handleSaveToStudioRoll = async () => {
    try {
      await saveStudioPhoto({
        id: `shot-${Date.now()}`,
        colorDataUrl: photoUrl,
        bwDataUrl: bwPhotoUrl || photoUrl,
        mode: activeFilter,
        poseId,
        poseTitle,
        createdAt: Date.now(),
        favorite: false,
      });
      setSavedToStudio(true);
    } catch (err) {
      console.warn('Could not store in IndexedDB Studio Roll:', err);
    }
  };

  const handleSendToAI = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('arpose_pending_photo_analysis', currentPhoto);
      onClose();
      router.push('/assistant?mode=analysis');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        const blob = await (await fetch(currentPhoto)).blob();
        const file = new File([blob], 'arpose-photo.jpg', { type: 'image/jpeg' });
        await navigator.share({
          title: 'My Pose with ArPose.',
          text: poseTitle ? `Shot using "${poseTitle}" on ArPose.` : 'Captured using ArPose. Photography Guide.',
          files: [file],
        });
      } catch {
        // Ignored or cancelled
      }
    } else {
      handleDownload();
    }
  };

  const content = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Photograph Captured Preview"
        className="relative w-full max-w-md sm:max-w-lg max-h-[92vh] flex flex-col bg-[#121212] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top header */}
        <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-white/10 text-white flex-shrink-0 bg-[#161616]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-semibold tracking-tight truncate">
                Photograph Captured
              </h3>
              {poseTitle && (
                <p className="text-[10px] font-mono text-neutral-400 truncate">{poseTitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {bwPhotoUrl && (
              <div className="inline-flex p-0.5 rounded-lg bg-white/10 border border-white/15 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setActiveFilter('color')}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    activeFilter === 'color'
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Color
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('bw')}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    activeFilter === 'bw'
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  B&W
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              type="button"
              aria-label="Close captured preview"
              className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Photo View */}
        <div className="relative flex-1 min-h-[240px] max-h-[55vh] w-full bg-black flex items-center justify-center overflow-hidden p-2">
          <img
            src={currentPhoto}
            alt="Captured pose preview"
            className="max-w-full max-h-[52vh] object-contain rounded"
          />
        </div>

        {/* Actions bar */}
        <div className="p-3.5 sm:p-4 bg-[#161616] border-t border-white/10 space-y-2.5 flex-shrink-0">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={onRetake}
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Shot
            </button>

            <button
              onClick={handleDownload}
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors shadow-sm"
            >
              {downloaded ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Download className="w-3.5 h-3.5" />}
              {downloaded ? 'Downloaded' : 'Download JPG'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveToStudioRoll}
              type="button"
              disabled={savedToStudio}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border text-xs transition-colors ${
                savedToStudio
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/10 bg-white/5 hover:bg-white/10 text-neutral-200'
              }`}
            >
              {savedToStudio ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
              <span>{savedToStudio ? 'Saved in Studio Roll' : 'Save to Studio Roll'}</span>
            </button>

            <button
              onClick={handleSendToAI}
              type="button"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-neutral-200 hover:text-white text-xs transition-colors"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>AI Critique</span>
            </button>

            <button
              onClick={handleShare}
              type="button"
              className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              title="Share"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
};
