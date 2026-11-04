'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  RotateCcw,
  Zap,
  ZapOff,
  Grid,
  Clock,
  FlipHorizontal,
  Sliders,
  AlertCircle,
  Eye,
  EyeOff,
  Palette
} from 'lucide-react';
import { Pose } from '@/types/pose';
import { POSES_DATA } from '@/data/poses';
import { getCustomUserPoses } from '@/utils/storage';
import { playTimerBeep, playShutterSound } from '@/utils/audio';
import { CameraCaptureModal } from './CameraCaptureModal';
import { UploadPoseModal } from '../pose/UploadPoseModal';
import { ImagePlus } from 'lucide-react';

interface CameraViewfinderProps {
  initialPoseId?: string | null;
}

type GridMode = 'none' | 'thirds' | 'crosshair' | 'spiral';
type TimerDuration = 0 | 3 | 5 | 10;

export const CameraViewfinder: React.FC<CameraViewfinderProps> = ({ initialPoseId }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [hasTorch, setHasTorch] = useState(false);
  const [torchOn, setTorchOn] = useState(false);

  // Settings
  const [gridMode, setGridMode] = useState<GridMode>('thirds');
  const [timerDuration, setTimerDuration] = useState<TimerDuration>(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [colorMode, setColorMode] = useState<'color' | 'bw'>('color');

  // Ghost / Reference Overlay
  const [customPoses, setCustomPoses] = useState<Pose[]>([]);
  const [selectedPose, setSelectedPose] = useState<Pose | null>(() => {
    if (initialPoseId) {
      return POSES_DATA.find((p) => p.id === initialPoseId) || POSES_DATA[0];
    }
    return POSES_DATA[0];
  });
  const [ghostOpacity, setGhostOpacity] = useState<number>(0.35);
  const [showGhost, setShowGhost] = useState<boolean>(true);
  const [flipGhost, setFlipGhost] = useState<boolean>(false);
  const [showControlsDrawer, setShowControlsDrawer] = useState<boolean>(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    const customs = getCustomUserPoses();
    setCustomPoses(customs);
    if (initialPoseId) {
      const match = [...customs, ...POSES_DATA].find((p) => p.id === initialPoseId);
      if (match) setSelectedPose(match);
    }
  }, [initialPoseId]);

  // Shutter & Captures
  const [isShutterActive, setIsShutterActive] = useState(false);
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [capturedBwPhotoUrl, setCapturedBwPhotoUrl] = useState<string | null>(null);
  const [isCaptureModalOpen, setIsCaptureModalOpen] = useState(false);

  // Start Camera
  const startCamera = useCallback(async () => {
    setCameraError(null);

    // Stop existing tracks
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API is not supported in this browser or context.');
      }

      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      };

      const newStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(newStream);

      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }

      // Check for torch capability
      const videoTrack = newStream.getVideoTracks()[0];
      if (videoTrack) {
        const capabilities = videoTrack.getCapabilities?.() as { torch?: boolean };
        if (capabilities?.torch) {
          setHasTorch(true);
        } else {
          setHasTorch(false);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to access device camera';
      console.warn('Camera access error:', msg);
      setCameraError(msg);
    }
  }, [facingMode]);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  // Flip Camera
  const handleFlipCamera = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  // Toggle Torch
  const handleToggleTorch = async () => {
    if (!stream) return;
    const track = stream.getVideoTracks()[0];
    if (track) {
      try {
        const next = !torchOn;
        await track.applyConstraints({
          advanced: [{ torch: next } as unknown as MediaTrackConstraintSet]
        });
        setTorchOn(next);
      } catch (err) {
        console.warn('Could not toggle torch:', err);
      }
    }
  };

  // Cycle Grid
  const cycleGrid = () => {
    const modes: GridMode[] = ['none', 'thirds', 'crosshair', 'spiral'];
    const nextIdx = (modes.indexOf(gridMode) + 1) % modes.length;
    setGridMode(modes[nextIdx]);
  };

  // Cycle Timer
  const cycleTimer = () => {
    const timers: TimerDuration[] = [0, 3, 5, 10];
    const nextIdx = (timers.indexOf(timerDuration) + 1) % timers.length;
    setTimerDuration(timers[nextIdx]);
  };

  // Shutter action
  const executeCapture = () => {
    setIsShutterActive(true);
    playShutterSound();
    if (navigator.vibrate) {
      navigator.vibrate([40, 30, 80]);
    }

    setTimeout(() => {
      setIsShutterActive(false);
    }, 200);

    const video = videoRef.current;
    if (!video) return;

    const canvas = canvasRef.current || document.createElement('canvas');
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // If front camera, mirror image for natural selfie orientation
    if (facingMode === 'user') {
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, width, height);

    // 1. Capture full natural color photo directly from camera sensor
    const colorDataUrl = canvas.toDataURL('image/jpeg', 0.95);

    // 2. Compute editorial monochrome grade with smooth photographic tonal range
    const imgData = ctx.getImageData(0, 0, width, height);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
      const contrasted = (lum - 128) * 1.08 + 128;
      const clamped = Math.min(255, Math.max(0, Math.round(contrasted)));
      d[i] = clamped;
      d[i + 1] = clamped;
      d[i + 2] = clamped;
    }
    ctx.putImageData(imgData, 0, 0);
    const bwDataUrl = canvas.toDataURL('image/jpeg', 0.95);

    setCapturedPhotoUrl(colorDataUrl);
    setCapturedBwPhotoUrl(bwDataUrl);
    setIsCaptureModalOpen(true);
  };

  // Trigger capture with timer
  const handleShutterClick = () => {
    if (countdown !== null) return; // Already running

    if (timerDuration === 0) {
      executeCapture();
      return;
    }

    let remaining = timerDuration;
    setCountdown(remaining);
    playTimerBeep(false);

    const interval = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        setCountdown(remaining);
        playTimerBeep(false);
      } else {
        clearInterval(interval);
        setCountdown(null);
        playTimerBeep(true);
        executeCapture();
      }
    }, 1000);
  };

  return (
    <div className="relative w-full h-[calc(100vh-140px)] sm:h-[calc(100vh-160px)] min-h-[520px] bg-black rounded-2xl overflow-hidden flex flex-col justify-between border border-neutral-800 shadow-2xl select-none">
      <canvas ref={canvasRef} className="hidden" />

      {/* Top Camera Controls Bar */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between p-3.5 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        {/* Timer Button */}
        <button
          onClick={cycleTimer}
          type="button"
          aria-label="Cycle Timer"
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white/90 text-xs font-mono backdrop-blur-md border border-white/10 transition-colors"
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{timerDuration === 0 ? 'Off' : `${timerDuration}s`}</span>
        </button>

        {/* Pose Picker Pill */}
        {selectedPose && (
          <button
            onClick={() => setShowControlsDrawer(!showControlsDrawer)}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium backdrop-blur-md border border-white/15 transition-all max-w-[180px] truncate"
          >
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="truncate">{selectedPose.title}</span>
          </button>
        )}

        {/* Right Action Icons: Color Mode, Grid & Torch */}
        <div className="flex items-center gap-1.5">
          {/* Color vs B&W Filter Switcher */}
          <button
            onClick={() => setColorMode((prev) => (prev === 'color' ? 'bw' : 'color'))}
            type="button"
            aria-label="Toggle Color / B&W Mode"
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono font-medium backdrop-blur-md border transition-all ${
              colorMode === 'color'
                ? 'bg-white/20 text-white border-white/30 hover:bg-white/30'
                : 'bg-white text-black border-white shadow-sm'
            }`}
            title={`Switch to ${colorMode === 'color' ? 'B&W' : 'Color'} mode`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>{colorMode === 'color' ? 'Color' : 'B&W'}</span>
          </button>

          <button
            onClick={cycleGrid}
            type="button"
            aria-label="Grid overlay"
            className={`p-2 rounded-full backdrop-blur-md border border-white/10 transition-colors ${
              gridMode !== 'none' ? 'bg-white text-black' : 'bg-black/60 text-white/90 hover:bg-black/80'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>

          {hasTorch && (
            <button
              onClick={handleToggleTorch}
              type="button"
              aria-label="Toggle Torch"
              className={`p-2 rounded-full backdrop-blur-md border border-white/10 transition-colors ${
                torchOn ? 'bg-amber-400 text-black' : 'bg-black/60 text-white/90 hover:bg-black/80'
              }`}
            >
              {torchOn ? <Zap className="w-3.5 h-3.5" /> : <ZapOff className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Main Viewfinder Frame */}
      <div className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden bg-neutral-950">
        {/* Real Live Camera Video Feed */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover transition-transform ${
            colorMode === 'bw' ? 'filter grayscale contrast-[1.12]' : ''
          } ${facingMode === 'user' ? 'scale-x-[-1]' : ''} ${cameraError ? 'hidden' : 'block'}`}
        />

        {/* Simulated Camera Viewfinder Fallback when camera permission is unavailable */}
        {cameraError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-neutral-300 bg-neutral-900/90 z-10">
            <AlertCircle className="w-10 h-10 text-neutral-400 mb-3" />
            <h3 className="text-base font-semibold text-white mb-1">Camera Permission Required</h3>
            <p className="text-xs text-neutral-400 max-w-sm mb-4 leading-relaxed">
              ArPose uses your device camera locally for pose guidance and zero-latency preview. No camera video is uploaded to any server.
            </p>
            <button
              onClick={startCamera}
              type="button"
              className="px-4 py-2 text-xs font-semibold rounded-full bg-white text-black hover:bg-neutral-200 transition-colors shadow-lg"
            >
              Grant Camera Permission
            </button>
          </div>
        )}

        {/* Translucent Reference Pose Ghost Overlay */}
        {selectedPose && showGhost && (
          <div
            className={`absolute inset-0 pointer-events-none z-10 flex items-center justify-center transition-opacity duration-200 ${
              flipGhost ? 'scale-x-[-1]' : ''
            }`}
            style={{ opacity: ghostOpacity }}
          >
            <div className="relative w-full h-full max-w-lg aspect-[3/4] mix-blend-screen">
              <Image
                src={selectedPose.coverImage}
                alt="Pose ghost overlay"
                fill
                unoptimized={Boolean(selectedPose.isCustom || selectedPose.coverImage.startsWith('data:') || selectedPose.coverImage.startsWith('blob:'))}
                className="object-contain filter grayscale contrast-[1.4] brightness-125"
              />
            </div>
          </div>
        )}

        {/* Grid Overlays */}
        {gridMode === 'thirds' && (
          <div className="absolute inset-0 pointer-events-none z-20 grid grid-cols-3 grid-rows-3 border border-white/20">
            <div className="border-r border-b border-white/25" />
            <div className="border-r border-b border-white/25" />
            <div className="border-b border-white/25" />
            <div className="border-r border-b border-white/25" />
            <div className="border-r border-b border-white/25" />
            <div className="border-b border-white/25" />
            <div className="border-r border-white/25" />
            <div className="border-r border-white/25" />
            <div />
          </div>
        )}

        {gridMode === 'crosshair' && (
          <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
            <div className="w-12 h-0.5 bg-white/40" />
            <div className="h-12 w-0.5 bg-white/40 absolute" />
            <div className="w-48 h-48 rounded-full border border-white/20 absolute" />
          </div>
        )}

        {gridMode === 'spiral' && (
          <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
            <div className="w-3/4 h-3/4 border border-white/25 rounded-tr-[120px] rounded-br-[40px] opacity-70" />
          </div>
        )}

        {/* Shutter Visual Flash Effect */}
        {isShutterActive && (
          <div className="absolute inset-0 bg-white z-40 animate-shutter pointer-events-none" />
        )}

        {/* Countdown Indicator Overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-none">
            <span className="text-8xl font-mono font-bold text-white tracking-tighter animate-ping">
              {countdown}
            </span>
          </div>
        )}
      </div>

      {/* Ghost Pose Quick Controls Drawer / Tray */}
      {showControlsDrawer && selectedPose && (
        <div className="absolute bottom-28 inset-x-4 sm:inset-x-8 z-30 p-4 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 text-white animate-fadeIn">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-neutral-400" />
              <span className="text-xs font-mono uppercase tracking-wider">Pose Ghost Overlay</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFlipGhost(!flipGhost)}
                type="button"
                className={`p-1.5 rounded-md border text-xs flex items-center gap-1 transition-colors ${
                  flipGhost ? 'bg-white text-black border-white' : 'bg-white/10 text-white border-white/20'
                }`}
                title="Mirror flip pose"
              >
                <FlipHorizontal className="w-3.5 h-3.5" />
                <span className="text-[10px]">Mirror</span>
              </button>

              <button
                onClick={() => setShowGhost(!showGhost)}
                type="button"
                className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
                title={showGhost ? 'Hide ghost' : 'Show ghost'}
              >
                {showGhost ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Opacity Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-neutral-400 font-mono">
              <span>Ghost Opacity</span>
              <span>{Math.round(ghostOpacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.85"
              step="0.05"
              value={ghostOpacity}
              onChange={(e) => setGhostOpacity(parseFloat(e.target.value))}
              className="w-full accent-white h-1.5 bg-neutral-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Switch Pose Quick Strip */}
          <div className="mt-3 pt-3 border-t border-white/10">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono text-neutral-400 uppercase">
                Switch Guide Pose
              </span>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="text-[10px] font-mono uppercase text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
              >
                <ImagePlus className="w-3 h-3" />
                <span>+ Attach Photo</span>
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none items-center">
              {/* Quick Attach Pose Button in strip */}
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="flex-shrink-0 w-12 h-16 rounded-md border border-dashed border-emerald-500/60 bg-emerald-950/30 hover:bg-emerald-900/40 text-emerald-400 flex flex-col items-center justify-center gap-1 transition-all"
                title="Attach your own photo from device"
              >
                <ImagePlus className="w-4 h-4" />
                <span className="text-[8px] font-mono uppercase leading-tight font-bold">Upload</span>
              </button>

              {/* Custom User Poses First */}
              {customPoses.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPose(p);
                    setShowGhost(true);
                  }}
                  type="button"
                  className={`flex-shrink-0 relative w-12 h-16 rounded-md overflow-hidden border transition-all ${
                    selectedPose.id === p.id ? 'border-emerald-400 ring-2 ring-emerald-400 scale-105 shadow-md' : 'border-emerald-600/50 opacity-80'
                  }`}
                  title={`${p.title} (Your Upload)`}
                >
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    unoptimized={Boolean(p.isCustom || p.coverImage.startsWith('data:') || p.coverImage.startsWith('blob:'))}
                    className="object-cover filter grayscale contrast-125"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-emerald-600/90 text-white text-[7px] font-mono uppercase text-center py-0.5">
                    User
                  </span>
                </button>
              ))}

              {/* Curated Library Poses */}
              {POSES_DATA.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPose(p)}
                  type="button"
                  className={`flex-shrink-0 relative w-12 h-16 rounded-md overflow-hidden border transition-all ${
                    selectedPose.id === p.id ? 'border-white scale-105 shadow-md' : 'border-neutral-700 opacity-60'
                  }`}
                  title={p.title}
                >
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    className="object-cover filter grayscale contrast-125"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Shutter & Controls Dock */}
      <div className="relative z-30 p-5 bg-gradient-to-t from-black via-black/90 to-transparent flex items-center justify-around">
        {/* Toggle Ghost Drawer */}
        <button
          onClick={() => setShowControlsDrawer(!showControlsDrawer)}
          type="button"
          aria-label="Pose overlay controls"
          className="p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white/90 border border-white/10 transition-colors backdrop-blur-md"
        >
          <Sliders className="w-5 h-5" />
        </button>

        {/* Shutter Button */}
        <button
          onClick={handleShutterClick}
          type="button"
          disabled={countdown !== null}
          aria-label="Capture photograph"
          className="relative w-18 h-18 p-1 rounded-full border-2 border-white/80 flex items-center justify-center transition-transform active:scale-90 hover:border-white shadow-xl"
        >
          <div className="w-14 h-14 rounded-full bg-white hover:bg-neutral-200 transition-colors" />
        </button>

        {/* Flip Camera */}
        <button
          onClick={handleFlipCamera}
          type="button"
          aria-label="Switch camera"
          className="p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white/90 border border-white/10 transition-colors backdrop-blur-md"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Photo Capture Preview Modal */}
      <CameraCaptureModal
        isOpen={isCaptureModalOpen}
        photoUrl={capturedPhotoUrl}
        bwPhotoUrl={capturedBwPhotoUrl}
        initialMode={colorMode}
        onRetake={() => {
          setIsCaptureModalOpen(false);
          setCapturedPhotoUrl(null);
          setCapturedBwPhotoUrl(null);
        }}
        onClose={() => {
          setIsCaptureModalOpen(false);
          setCapturedPhotoUrl(null);
          setCapturedBwPhotoUrl(null);
        }}
      />

      {/* Upload Custom Pose Modal */}
      <UploadPoseModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onPoseCreated={(newPose) => {
          setCustomPoses((prev) => [newPose, ...prev]);
          setSelectedPose(newPose);
          setShowGhost(true);
        }}
      />
    </div>
  );
};
