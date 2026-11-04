'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Download, RotateCcw, Sparkles, X, Check, Share2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CameraCaptureModalProps {
  isOpen: boolean;
  photoUrl: string | null;
  bwPhotoUrl?: string | null;
  initialMode?: 'color' | 'bw';
  onRetake: () => void;
  onClose: () => void;
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  photoUrl,
  bwPhotoUrl,
  initialMode = 'color',
  onRetake,
  onClose,
}) => {
  const router = useRouter();
  const [downloaded, setDownloaded] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'color' | 'bw'>(initialMode);

  React.useEffect(() => {
    if (isOpen) {
      setActiveFilter(initialMode);
    }
  }, [isOpen, initialMode]);

  if (!isOpen || !photoUrl) return null;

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

  const handleSendToAI = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('arpose_pending_photo_analysis', currentPhoto);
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
          text: 'Captured using ArPose. Photography Guide.',
          files: [file]
        });
      } catch {
        // Ignored or cancelled
      }
    } else {
      handleDownload();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md sm:max-w-lg max-h-[92vh] flex flex-col bg-[#121212] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top header */}
        <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-white/10 text-white flex-shrink-0 bg-[#161616]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-xs sm:text-sm font-semibold tracking-tight">Photograph Captured</h3>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Filter Toggle: Color vs B&W */}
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
              className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Photo View */}
        <div className="relative flex-1 min-h-[260px] max-h-[58vh] w-full bg-black flex items-center justify-center overflow-hidden">
          <Image
            src={currentPhoto}
            alt="Captured pose preview"
            fill
            unoptimized
            className="object-contain"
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
              {downloaded ? 'Saved to Device' : 'Download Photo'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSendToAI}
              type="button"
              className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs transition-colors"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Get AI Pose Critique</span>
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
};
