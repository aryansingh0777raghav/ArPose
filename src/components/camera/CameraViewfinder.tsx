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
  Palette,
  ImagePlus,
  Compass,
  Sun,
  Maximize,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Pose } from '@/types/pose';
import { POSES_DATA } from '@/data/poses';
import { getCustomUserPoses, getUserPreferences } from '@/utils/storage';
import { playTimerBeep, playShutterSound } from '@/utils/audio';
import { CameraCaptureModal } from './CameraCaptureModal';
import { UploadPoseModal } from '../pose/UploadPoseModal';

interface CameraViewfinderProps {
  initialPoseId?: string | null;
}

type GridMode = 'none' | 'thirds' | 'crosshair' | 'spiral';
type TimerDuration = 0 | 3 | 5 | 10;
type AspectRatioMode = 'full' | '3:4' | '9:16' | '1:1';

const PREF_GRID_MAP: Record<string, GridMode> = {
  ruleOfThirds: 'thirds',
  goldenSpiral: 'spiral',
  crosshair: 'crosshair',
  none: 'none',
};

export const CameraViewfinder: React.FC<CameraViewfinderProps> = ({ initialPoseId }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [hasTorch, setHasTorch] = useState(false);
  const [torchOn, setTorchOn] = useState(false);

  // Camera Settings synced from user preferences
  const [gridMode, setGridMode] = useState<GridMode>('thirds');
  const [timerDuration, setTimerDuration] = useState<TimerDuration>(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [colorMode, setColorMode] = useState<'color' | 'bw'>('color');
  const [aspectMode, setAspectMode] = useState<AspectRatioMode>('full');
  const [exposureBoost, setExposureBoost] = useState<number>(1.0); // 0.8 to 1.25

  // Ghost / Reference Overlay Pro Controls
  const [customPoses, setCustomPoses] = useState<Pose[]>([]);
  const [selectedPose, setSelectedPose] = useState<Pose | null>(() => {
    if (initialPoseId) {
      return POSES_DATA.find((p) => p.id === initialPoseId) || POSES_DATA[0];
    }
    return POSES_DATA[0];
  });
  const [ghostOpacity, setGhostOpacity] = useState<number>(0.35);
  const [ghostScale, setGhostScale] = useState<number>(1.0);
  const [ghostOutlineBoost, setGhostOutlineBoost] = useState<boolean>(false);
  const [showGhost, setShowGhost] = useState<boolean>(true);
  const [flipGhost, setFlipGhost] = useState<boolean>(false);
  const [showControlsDrawer, setShowControlsDrawer] = useState<boolean>(false);
  const [showCueCard, setShowCueCard] = useState<boolean>(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Optional Device Level Indicator (Horizon Tilt)
  const [horizonTiltDeg, setHorizonTiltDeg] = useState<number | null>(null);

  // Shutter & Captures
  const [isShutterActive, setIsShutterActive] = useState(false);
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [capturedBwPhotoUrl, setCapturedBwPhotoUrl] = useState<string | null>(null);
  const [isCaptureModalOpen, setIsCaptureModalOpen] = useState(false);

  // Hydrate saved user defaults & custom poses on mount
  useEffect(() => {
    const prefs = getUserPreferences();
    setTimerDuration(prefs.cameraTimer);
    setGridMode(PREF_GRID_MAP[prefs.gridType] || 'thirds');
    setGhostOpacity(prefs.ghostOpacity);

    const customs = getCustomUserPoses();
    setCustomPoses(customs);
    if (initialPoseId) {
      const match = [...customs, ...POSES_DATA].find((p) => p.id === initialPoseId);
      if (match) setSelectedPose(match);
    }

    const handleCustomChange = () => setCustomPoses(getCustomUserPoses());
    window.addEventListener('arpose-custom-poses-changed', handleCustomChange);
    return () => window.removeEventListener('arpose-custom-poses-changed', handleCustomChange);
  }, [initialPoseId]);

  // Listen to subtle horizon orientation on mobile devices
  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (typeof e.gamma === 'number') {
        setHorizonTiltDeg(Math.max(-45, Math.min(45, Math.round(e.gamma))));
      }
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  // Start / Restart Camera safely tracking active tracks
  const stopCurrentStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    stopCurrentStream();

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API requires HTTPS or localhost in this browser.');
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
      streamRef.current = newStream;

      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }

      const videoTrack = newStream.getVideoTracks()[0];
      if (videoTrack) {
        const capabilities = videoTrack.getCapabilities?.() as { torch?: boolean };
        setHasTorch(Boolean(capabilities?.torch));
        setTorchOn(false);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to access device camera';
      console.warn('Camera access error:', msg);
      setCameraError(msg);
    }
  }, [facingMode, stopCurrentStream]);

  useEffect(() => {
    startCamera();
    return () => {
      stopCurrentStream();
    };
  }, [startCamera, stopCurrentStream]);

  const handleFlipCamera = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  const handleToggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    try {
      const next = !torchOn;
      await track.applyConstraints({
        advanced: [{ torch: next } as unknown as MediaTrackConstraintSet],
      });
      setTorchOn(next);
    } catch (err) {
      console.warn('Could not toggle torch:', err);
    }
  };

  const cycleGrid = () => {
    const modes: GridMode[] = ['none', 'thirds', 'crosshair', 'spiral'];
    setGridMode(modes[(modes.indexOf(gridMode) + 1) % modes.length]);
  };

  const cycleTimer = () => {
    const timers: TimerDuration[] = [0, 3, 5, 10];
    setTimerDuration(timers[(timers.indexOf(timerDuration) + 1) % timers.length]);
  };

  const cycleAspect = () => {
    const ratios: AspectRatioMode[] = ['full', '3:4', '9:16', '1:1'];
    setAspectMode(ratios[(ratios.indexOf(aspectMode) + 1) % ratios.length]);
  };

  // Shutter execution with Aspect Ratio crop & EV brightness match
  const executeCapture = useCallback(() => {
    setIsShutterActive(true);
    playShutterSound();
    if (navigator.vibrate) {
      navigator.vibrate([40, 30, 80]);
    }

    setTimeout(() => setIsShutterActive(false), 200);

    const video = videoRef.current;
    if (!video || !video.videoWidth) return;

    const srcW = video.videoWidth;
    const srcH = video.videoHeight;

    // Determine crop rectangle for chosen aspect ratio
    let cropX = 0;
    let cropY = 0;
    let cropW = srcW;
    let cropH = srcH;

    if (aspectMode !== 'full') {
      const targetRatio =
        aspectMode === '3:4' ? 3 / 4 : aspectMode === '9:16' ? 9 / 16 : 1;
      const srcRatio = srcW / srcH;
      if (srcRatio > targetRatio) {
        cropW = Math.round(srcH * targetRatio);
        cropX = Math.round((srcW - cropW) / 2);
      } else {
        cropH = Math.round(srcW / targetRatio);
        cropY = Math.round((srcH - cropH) / 2);
      }
    }

    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = cropW;
    canvas.height = cropH;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    if (facingMode === 'user') {
      ctx.translate(cropW, 0);
      ctx.scale(-1, 1);
    }
    ctx.filter = `brightness(${exposureBoost})`;
    ctx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
    ctx.restore();
    ctx.filter = 'none';

    const colorDataUrl = canvas.toDataURL('image/jpeg', 0.94);

    // High-contrast Rec. 709 monochrome render
    const imgData = ctx.getImageData(0, 0, cropW, cropH);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = d[i] * 0.2126 + d[i + 1] * 0.7152 + d[i + 2] * 0.0722;
      const contrasted = (lum - 128) * 1.1 + 128;
      const clamped = Math.min(255, Math.max(0, Math.round(contrasted)));
      d[i] = clamped;
      d[i + 1] = clamped;
      d[i + 2] = clamped;
    }
    ctx.putImageData(imgData, 0, 0);
    const bwDataUrl = canvas.toDataURL('image/jpeg', 0.94);

    setCapturedPhotoUrl(colorDataUrl);
    setCapturedBwPhotoUrl(bwDataUrl);
    setIsCaptureModalOpen(true);
  }, [aspectMode, exposureBoost, facingMode]);

  const handleShutterClick = useCallback(() => {
    if (countdown !== null || cameraError) return;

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
  }, [countdown, cameraError, timerDuration, executeCapture]);

  // Keyboard Shutter shortcut (Spacebar when drawer/modal closed)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' &&
        !isCaptureModalOpen &&
        !isUploadModalOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        handleShutterClick();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCaptureModalOpen, isUploadModalOpen, handleShutterClick]);

  const aspectFrameClass =
    aspectMode === '3:4'
      ? 'max-w-[440px] aspect-[3/4] mx-auto border-x border-white/25'
      : aspectMode === '9:16'
      ? 'max-w-[360px] aspect-[9/16] mx-auto border-x border-white/25'
      : aspectMode === '1:1'
      ? 'max-w-[500px] aspect-square mx-auto border border-white/25'
      : 'w-full h-full';

  return (
    <div className="relative w-full h-[calc(100vh-140px)] sm:h-[calc(100vh-160px)] min-h-[540px] bg-black rounded-2xl overflow-hidden flex flex-col justify-between border border-neutral-800 shadow-2xl select-none">
      <canvas ref={canvasRef} className="hidden" />

      {/* Top Camera Controls Bar */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between p-3 sm:p-3.5 bg-gradient-to-b from-black/85 via-black/45 to-transparent gap-2">
        <div className="flex items-center gap-1.5">
          {/* Timer Button */}
          <button
            onClick={cycleTimer}
            type="button"
            aria-label="Cycle Timer"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white/90 text-xs font-mono backdrop-blur-md border border-white/15 transition-colors"
            title="Shutter timer (0s, 3s, 5s, 10s)"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{timerDuration === 0 ? '0s' : `${timerDuration}s`}</span>
          </button>

          {/* Aspect Ratio Switcher */}
          <button
            onClick={cycleAspect}
            type="button"
            aria-label="Cycle aspect ratio"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white/90 text-xs font-mono backdrop-blur-md border border-white/15 transition-colors uppercase"
            title="Switch framing ratio"
          >
            <Maximize className="w-3 h-3" />
            <span>{aspectMode}</span>
          </button>
        </div>

        {/* Selected Pose Pill */}
        {selectedPose && (
          <button
            onClick={() => setShowControlsDrawer(!showControlsDrawer)}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-medium backdrop-blur-md border border-white/20 transition-all max-w-[165px] sm:max-w-[220px] truncate"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
            <span className="truncate">{selectedPose.title}</span>
          </button>
        )}

        {/* Right Action Icons */}
        <div className="flex items-center gap-1.5">
          {/* Color vs B&W Mode */}
          <button
            onClick={() => setColorMode((prev) => (prev === 'color' ? 'bw' : 'color'))}
            type="button"
            aria-label="Toggle Color / B&W Mode"
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono font-medium backdrop-blur-md border transition-all ${
              colorMode === 'color'
                ? 'bg-white/15 text-white border-white/25 hover:bg-white/25'
                : 'bg-white text-black border-white shadow-sm'
            }`}
            title={`Switch to ${colorMode === 'color' ? 'B&W' : 'Color'} preview`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{colorMode === 'color' ? 'Color' : 'B&W'}</span>
          </button>

          <button
            onClick={cycleGrid}
            type="button"
            aria-label="Cycle composition grid"
            className={`p-2 rounded-full backdrop-blur-md border border-white/15 transition-colors ${
              gridMode !== 'none' ? 'bg-white text-black' : 'bg-black/60 text-white/90 hover:bg-black/80'
            }`}
            title={`Grid: ${gridMode}`}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>

          {hasTorch && (
            <button
              onClick={handleToggleTorch}
              type="button"
              aria-label="Toggle Torch"
              className={`p-2 rounded-full backdrop-blur-md border border-white/15 transition-colors ${
                torchOn ? 'bg-amber-400 text-black' : 'bg-black/60 text-white/90 hover:bg-black/80'
              }`}
            >
              {torchOn ? <Zap className="w-3.5 h-3.5" /> : <ZapOff className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Live Pose Coaching Teleprompter Pill (Collapsible inside Viewfinder) */}
      {selectedPose && !cameraError && (
        <div className="absolute top-14 left-3 right-3 sm:left-auto sm:right-4 sm:max-w-xs z-20 flex flex-col items-end pointer-events-none">
          <button
            type="button"
            onClick={() => setShowCueCard(!showCueCard)}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 hover:bg-black/85 text-white/90 border border-white/15 text-[10px] font-mono backdrop-blur-md transition-colors"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Pose Cues</span>
            {showCueCard ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {showCueCard && (
            <div className="pointer-events-auto mt-1.5 w-full p-3 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-[11px] text-neutral-200 space-y-1.5 shadow-xl animate-fadeIn">
              <div>
                <span className="text-[9px] font-mono uppercase text-neutral-400 block">Body:</span>
                <p className="leading-snug">{selectedPose.instructions.bodyPositioning}</p>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-neutral-400 block">Hands:</span>
                <p className="leading-snug">{selectedPose.instructions.handPlacement}</p>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-neutral-400 block">Lens & Angle:</span>
                <p className="leading-snug text-neutral-300">{selectedPose.guidance.cameraAngle}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Subtle Horizon Tilt Level Indicator when mobile gyroscope available */}
      {horizonTiltDeg !== null && !cameraError && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex items-center justify-center">
          <div
            className={`w-14 h-[1.5px] transition-colors ${
              Math.abs(horizonTiltDeg) <= 2 ? 'bg-emerald-400/80' : 'bg-white/35'
            }`}
            style={{ transform: `rotate(${-horizonTiltDeg}deg)` }}
          />
        </div>
      )}

      {/* Main Viewfinder Frame */}
      <div className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden bg-neutral-950">
        <div className={`relative overflow-hidden transition-all duration-200 flex items-center justify-center ${aspectFrameClass}`}>
          {/* Real Live Camera Video Feed */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ filter: `${colorMode === 'bw' ? 'grayscale(100%) contrast(1.12) ' : ''}brightness(${exposureBoost})` }}
            className={`w-full h-full object-cover transition-transform ${
              facingMode === 'user' ? 'scale-x-[-1]' : ''
            } ${cameraError ? 'hidden' : 'block'}`}
          />

          {/* Permission Unavailable Fallback */}
          {cameraError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-neutral-300 bg-neutral-900/95 z-10">
              <AlertCircle className="w-10 h-10 text-neutral-400 mb-3" />
              <h3 className="text-base font-semibold text-white mb-1">Camera Access Required</h3>
              <p className="text-xs text-neutral-400 max-w-sm mb-2 leading-relaxed">
                {cameraError}
              </p>
              <p className="text-[11px] text-neutral-500 max-w-sm mb-4">
                ArPose processes live camera feeds strictly on your device over HTTPS or localhost. Nothing is ever uploaded.
              </p>
              <button
                onClick={startCamera}
                type="button"
                className="px-4 py-2 text-xs font-semibold rounded-full bg-white text-black hover:bg-neutral-200 transition-colors shadow-lg"
              >
                Retry Camera Access
              </button>
            </div>
          )}

          {/* Translucent Reference Pose Ghost Overlay */}
          {selectedPose && showGhost && (
            <div
              className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center transition-opacity duration-200"
              style={{ opacity: ghostOpacity }}
            >
              <div
                className={`relative w-full h-full max-w-lg aspect-[3/4] ${
                  ghostOutlineBoost ? 'mix-blend-difference' : 'mix-blend-screen'
                }`}
                style={{
                  transform: `scale(${flipGhost ? -ghostScale : ghostScale}, ${ghostScale})`,
                }}
              >
                <Image
                  src={selectedPose.coverImage}
                  alt="Pose ghost overlay"
                  fill
                  unoptimized={Boolean(
                    selectedPose.isCustom ||
                      selectedPose.coverImage.startsWith('data:') ||
                      selectedPose.coverImage.startsWith('blob:')
                  )}
                  className={`object-contain filter grayscale ${
                    ghostOutlineBoost
                      ? 'contrast-[2.4] brightness-125 invert'
                      : 'contrast-[1.45] brightness-125'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Grid Overlays */}
          {gridMode === 'thirds' && (
            <div className="absolute inset-0 pointer-events-none z-20 grid grid-cols-3 grid-rows-3 border border-white/15">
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
              <div className="w-full h-[1px] bg-white/25" />
              <div className="h-full w-[1px] bg-white/25 absolute" />
              <div className="w-16 h-16 rounded-full border border-white/30" />
            </div>
          )}

          {gridMode === 'spiral' && (
            <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
              <div className="w-3/4 h-3/4 border border-white/25 rounded-tr-[120px] rounded-br-[40px] opacity-70" />
            </div>
          )}
        </div>

        {/* Shutter Flash */}
        {isShutterActive && (
          <div className="absolute inset-0 bg-white z-40 animate-shutter pointer-events-none" />
        )}

        {/* Countdown Overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/45 backdrop-blur-sm pointer-events-none">
            <span className="text-8xl font-mono font-bold text-white tracking-tighter animate-ping">
              {countdown}
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300 mt-4">
              Hold Your Pose
            </span>
          </div>
        )}
      </div>

      {/* Pro Controls Drawer (Ghost Overlay, Scale, EV Exposure, Quick Pose Strip) */}
      {showControlsDrawer && selectedPose && (
        <div className="absolute bottom-24 inset-x-3 sm:inset-x-8 z-30 p-4 rounded-2xl bg-black/90 backdrop-blur-lg border border-white/15 text-white animate-fadeIn space-y-3.5 max-h-[55vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-neutral-400" />
              <span className="text-xs font-mono uppercase tracking-wider">Studio & Ghost Controls</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setGhostOutlineBoost(!ghostOutlineBoost)}
                type="button"
                className={`p-1.5 rounded-md border text-[10px] font-mono flex items-center gap-1 transition-colors ${
                  ghostOutlineBoost ? 'bg-white text-black border-white font-semibold' : 'bg-white/10 text-white border-white/20'
                }`}
                title="High-contrast silhouette mode"
              >
                <Compass className="w-3 h-3" />
                <span>Contrast</span>
              </button>

              <button
                onClick={() => setFlipGhost(!flipGhost)}
                type="button"
                className={`p-1.5 rounded-md border text-[10px] font-mono flex items-center gap-1 transition-colors ${
                  flipGhost ? 'bg-white text-black border-white font-semibold' : 'bg-white/10 text-white border-white/20'
                }`}
                title="Mirror flip ghost reference"
              >
                <FlipHorizontal className="w-3 h-3" />
                <span>Mirror</span>
              </button>

              <button
                onClick={() => setShowGhost(!showGhost)}
                type="button"
                className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
                title={showGhost ? 'Hide ghost overlay' : 'Show ghost overlay'}
              >
                {showGhost ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Sliders Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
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

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>Ghost Scale</span>
                <span>{ghostScale.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.6"
                max="1.4"
                step="0.05"
                value={ghostScale}
                onChange={(e) => setGhostScale(parseFloat(e.target.value))}
                className="w-full accent-white h-1.5 bg-neutral-700 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span className="flex items-center gap-1">
                  <Sun className="w-3 h-3" /> Exposure Trim
                </span>
                <span>{exposureBoost >= 1 ? `+${Math.round((exposureBoost - 1) * 100)}%` : `${Math.round((exposureBoost - 1) * 100)}%`}</span>
              </div>
              <input
                type="range"
                min="0.75"
                max="1.30"
                step="0.05"
                value={exposureBoost}
                onChange={(e) => setExposureBoost(parseFloat(e.target.value))}
                className="w-full accent-white h-1.5 bg-neutral-700 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Switch Pose Quick Strip */}
          <div className="pt-2.5 border-t border-white/10">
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
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="flex-shrink-0 w-12 h-16 rounded-md border border-dashed border-emerald-500/60 bg-emerald-950/30 hover:bg-emerald-900/40 text-emerald-400 flex flex-col items-center justify-center gap-1 transition-all"
                title="Attach your own photo from device"
              >
                <ImagePlus className="w-4 h-4" />
                <span className="text-[8px] font-mono uppercase leading-tight font-bold">Upload</span>
              </button>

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
                    unoptimized
                    className="object-cover filter grayscale contrast-125"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-emerald-600/90 text-white text-[7px] font-mono uppercase text-center py-0.5">
                    User
                  </span>
                </button>
              ))}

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
      <div className="relative z-30 p-4 sm:p-5 bg-gradient-to-t from-black via-black/90 to-transparent flex items-center justify-around">
        <button
          onClick={() => setShowControlsDrawer(!showControlsDrawer)}
          type="button"
          aria-label="Pose overlay controls"
          className={`p-3 rounded-full border transition-colors backdrop-blur-md ${
            showControlsDrawer
              ? 'bg-white text-black border-white'
              : 'bg-neutral-900/80 hover:bg-neutral-800 text-white/90 border-white/15'
          }`}
        >
          <Sliders className="w-5 h-5" />
        </button>

        {/* Shutter Button (Fixed valid Tailwind sizing) */}
        <button
          onClick={handleShutterClick}
          type="button"
          disabled={countdown !== null || Boolean(cameraError)}
          aria-label="Capture photograph"
          className="relative w-16 h-16 p-1 rounded-full border-2 border-white/85 flex items-center justify-center transition-transform active:scale-90 hover:border-white shadow-xl disabled:opacity-40"
        >
          <div className="w-12 h-12 rounded-full bg-white hover:bg-neutral-200 transition-colors" />
        </button>

        <button
          onClick={handleFlipCamera}
          type="button"
          aria-label="Switch camera"
          className="p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white/90 border border-white/15 transition-colors backdrop-blur-md"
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
        poseId={selectedPose?.id}
        poseTitle={selectedPose?.title}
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
