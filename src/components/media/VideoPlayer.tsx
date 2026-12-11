'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Maximize, Minimize, Pause, Play, Settings, Volume1, Volume2, VolumeX } from 'lucide-react';

export interface VideoSource {
  /** Label shown in the quality menu, e.g. "1080p". */
  label: string;
  height: number;
  src: string;
}

export interface VideoThumbnails {
  /** Sprite sheet with one frame every `interval` seconds, laid out in `columns` columns. */
  src: string;
  interval: number;
  columns: number;
  width: number;
  height: number;
}

export interface VideoPlayerLabels {
  play: string;
  pause: string;
  mute: string;
  unmute: string;
  volume: string;
  seek: string;
  settings: string;
  speed: string;
  quality: string;
  auto: string;
  normal: string;
  fullscreen: string;
  exitFullscreen: string;
}

interface VideoPlayerProps {
  sources: VideoSource[];
  poster: string;
  thumbnails?: VideoThumbnails;
  title: string;
  labels: VideoPlayerLabels;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const HIDE_DELAY = 2600;

function formatTime(value: number) {
  if (!Number.isFinite(value) || value < 0) return '0:00';
  const total = Math.floor(value);
  const minutes = Math.floor(total / 60);
  const seconds = String(total % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

/** Picks the smallest source that still covers the rendered width (by DPR), respecting Save-Data. */
function pickAutoSource(sources: VideoSource[], width: number) {
  const sorted = [...sources].sort((a, b) => a.height - b.height);
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return sorted[0];
  const neededHeight = (width * Math.min(window.devicePixelRatio || 1, 2) * 9) / 16;
  return sorted.find(source => source.height >= neededHeight * 0.9) ?? sorted[sorted.length - 1];
}

export default function VideoPlayer({ sources, poster, thumbnails, title, labels }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeAt = useRef<{ time: number; play: boolean } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [qualityMode, setQualityMode] = useState<string>('auto');
  const [activeSource, setActiveSource] = useState<VideoSource>(sources[0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [hover, setHover] = useState<{ ratio: number; x: number } | null>(null);

  const progress = duration ? currentTime / duration : 0;

  // Choose the initial quality once the player knows its rendered width.
  useEffect(() => {
    const width = containerRef.current?.clientWidth ?? 1280;
    setActiveSource(pickAutoSource(sources, width));
  }, [sources]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) setShowControls(false);
    }, HIDE_DELAY);
  }, []);

  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(document.fullscreenElement === containerRef.current);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const controlsVisible = showControls || !isPlaying || isSettingsOpen || isScrubbing;

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      void video.play();
    } else {
      video.pause();
    }
  }, []);

  const seekTo = useCallback((time: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.min(Math.max(time, 0), video.duration);
    setCurrentTime(video.currentTime);
  }, []);

  const applyVolume = useCallback((next: number) => {
    const video = videoRef.current;
    if (!video) return;
    const clamped = Math.min(Math.max(next, 0), 1);
    video.volume = clamped;
    video.muted = clamped === 0;
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 0.6;
    } else {
      video.muted = true;
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void container.requestFullscreen?.();
    }
  }, []);

  const changeSpeed = (value: number) => {
    setSpeed(value);
    if (videoRef.current) videoRef.current.playbackRate = value;
  };

  const changeQuality = (mode: string) => {
    setQualityMode(mode);
    const next =
      mode === 'auto'
        ? pickAutoSource(sources, containerRef.current?.clientWidth ?? 1280)
        : sources.find(source => source.label === mode);
    if (!next || next.src === activeSource.src) return;
    const video = videoRef.current;
    resumeAt.current = video ? { time: video.currentTime, play: !video.paused } : null;
    setActiveSource(next);
  };

  // Keeps position, speed and play state when the quality (src) changes.
  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    setDuration(video.duration);
    video.playbackRate = speed;
    if (resumeAt.current) {
      video.currentTime = resumeAt.current.time;
      if (resumeAt.current.play) void video.play();
      resumeAt.current = null;
    }
  };

  const handleProgress = () => {
    const video = videoRef.current;
    if (!video || !video.duration || video.buffered.length === 0) return;
    setBuffered(video.buffered.end(video.buffered.length - 1) / video.duration);
  };

  const ratioFromPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return { ratio: 0, x: 0 };
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    return { ratio: x / rect.width, x };
  };

  const onTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    const { ratio } = ratioFromPointer(e.clientX);
    seekTo(ratio * duration);
  };

  const onTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const point = ratioFromPointer(e.clientX);
    setHover(point);
    if (isScrubbing) seekTo(point.ratio * duration);
  };

  const onTrackPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setIsScrubbing(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && isSettingsOpen) {
      setIsSettingsOpen(false);
      return;
    }
    if (e.target instanceof HTMLElement && e.target.closest('[data-player-menu]')) return;
    const video = videoRef.current;
    if (!video) return;
    switch (e.key) {
      case ' ':
      case 'k':
        togglePlay();
        break;
      case 'ArrowLeft':
      case 'j':
        seekTo(video.currentTime - 5);
        break;
      case 'ArrowRight':
      case 'l':
        seekTo(video.currentTime + 5);
        break;
      case 'ArrowUp':
        applyVolume(video.volume + 0.1);
        break;
      case 'ArrowDown':
        applyVolume(video.volume - 0.1);
        break;
      case 'm':
        toggleMute();
        break;
      case 'f':
        toggleFullscreen();
        break;
      case 'Escape':
        if (isSettingsOpen) setIsSettingsOpen(false);
        return;
      default:
        return;
    }
    e.preventDefault();
    revealControls();
  };

  const effectiveVolume = isMuted ? 0 : volume;
  const VolumeIcon = effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;

  const thumbIndex =
    hover && thumbnails && duration ? Math.min(Math.floor((hover.ratio * duration) / thumbnails.interval), Math.floor(duration / thumbnails.interval)) : 0;
  const trackWidth = trackRef.current?.clientWidth ?? 0;
  const previewWidth = thumbnails?.width ?? 0;
  const previewLeft = hover ? Math.min(Math.max(hover.x - previewWidth / 2, 0), Math.max(trackWidth - previewWidth, 0)) : 0;

  const iconButton =
    'flex size-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={title}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerMove={revealControls}
      onPointerLeave={() => {
        setHover(null);
        if (isPlaying) setShowControls(false);
      }}
      className={`group/player relative aspect-video w-full overflow-hidden bg-black outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        isFullscreen ? 'rounded-none' : 'rounded-xl'
      } ${isFullscreen && !controlsVisible ? 'cursor-none' : ''}`}
    >
      <video
        ref={videoRef}
        key={activeSource.src}
        src={activeSource.src}
        poster={poster}
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-contain"
        data-cursor={isPlaying ? undefined : 'play'}
        onClick={() => {
          togglePlay();
          setIsSettingsOpen(false);
        }}
        onDoubleClick={toggleFullscreen}
        onPlay={() => {
          setIsPlaying(true);
          revealControls();
        }}
        onPause={() => {
          setIsPlaying(false);
          setShowControls(true);
        }}
        onEnded={() => setIsPlaying(false)}
        onTimeUpdate={e => {
          if (!isScrubbing) setCurrentTime(e.currentTarget.currentTime);
        }}
        onLoadedMetadata={handleLoadedMetadata}
        onDurationChange={e => setDuration(e.currentTarget.duration)}
        onProgress={handleProgress}
        onVolumeChange={e => {
          setVolume(e.currentTarget.volume);
          setIsMuted(e.currentTarget.muted);
        }}
      />

      {/* Big centered play button before start / while paused */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.button
            type="button"
            key="big-play"
            data-cursor="play"
            onClick={togglePlay}
            aria-label={labels.play}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/60 bg-black/55 text-primary shadow-lg backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground md:size-20"
          >
            <Play className="ml-1 size-7 fill-current md:size-8" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Settings menu: lives at container level so it is sized by the player, not the control bar */}
      <AnimatePresence>
        {isSettingsOpen && (
          <motion.div
            role="menu"
            data-player-menu
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className={`absolute right-2 z-20 max-h-[calc(100%-4.5rem)] overflow-y-auto overscroll-contain rounded-xl border border-white/15 bg-black/85 text-white shadow-2xl backdrop-blur-xl md:right-4 ${
              isCompact ? 'bottom-12 w-[min(17rem,calc(100%-1rem))] p-2.5' : 'bottom-16 w-60 p-3 md:bottom-[4.5rem]'
            }`}
          >
            <p className={`font-mono text-[10px] tracking-[.14em] text-white/55 uppercase ${isCompact ? 'mb-1' : 'mb-2'}`}>
              {labels.speed}
            </p>
            <div className={`grid gap-1.5 ${isCompact ? 'mb-2.5 grid-cols-6' : 'mb-4 grid-cols-3'}`}>
              {SPEEDS.map(value => (
                <button
                  key={value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={speed === value}
                  onClick={() => changeSpeed(value)}
                  className={`rounded-md py-1.5 font-mono transition-colors ${isCompact ? 'text-[10px]' : 'px-2 text-xs'} ${
                    speed === value ? 'bg-primary text-primary-foreground' : 'bg-white/5 text-white/80 hover:bg-white/15'
                  }`}
                >
                  {value === 1 && !isCompact ? labels.normal : `${value}x`}
                </button>
              ))}
            </div>

            <p className={`font-mono text-[10px] tracking-[.14em] text-white/55 uppercase ${isCompact ? 'mb-1' : 'mb-2'}`}>
              {labels.quality}
            </p>
            <div className={isCompact ? 'grid grid-cols-4 gap-1.5' : 'flex flex-col gap-0.5'}>
              {['auto', ...sources.map(source => source.label)].map(mode =>
                isCompact ? (
                  <button
                    key={mode}
                    type="button"
                    role="menuitemradio"
                    aria-checked={qualityMode === mode}
                    onClick={() => changeQuality(mode)}
                    className={`rounded-md py-1.5 font-mono text-[10px] transition-colors ${
                      qualityMode === mode ? 'bg-primary text-primary-foreground' : 'bg-white/5 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {mode === 'auto' ? 'Auto' : mode}
                  </button>
                ) : (
                  <button
                    key={mode}
                    type="button"
                    role="menuitemradio"
                    aria-checked={qualityMode === mode}
                    onClick={() => changeQuality(mode)}
                    className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm text-white/85 transition-colors hover:bg-white/10"
                  >
                    <span>
                      {mode === 'auto' ? `${labels.auto} (${activeSource.label})` : mode}
                      {mode === '1080p' && <span className="ml-1.5 font-mono text-[9px] text-primary">HD</span>}
                    </span>
                    {qualityMode === mode && <Check className="size-4 text-primary" aria-hidden="true" />}
                  </button>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom control bar */}
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pb-2.5 pt-14 transition-opacity duration-300 md:px-5 md:pb-4 ${
          controlsVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Timeline */}
        <div className="relative">
          {hover && thumbnails && duration > 0 && (
            <div
              className="pointer-events-none absolute bottom-6 z-10 flex flex-col items-center gap-1.5"
              style={{ left: previewLeft, width: previewWidth }}
              aria-hidden="true"
            >
              <div
                className="overflow-hidden rounded-lg border border-white/25 shadow-xl"
                style={{
                  width: thumbnails.width,
                  height: thumbnails.height,
                  backgroundImage: `url(${thumbnails.src})`,
                  backgroundPosition: `-${(thumbIndex % thumbnails.columns) * thumbnails.width}px -${
                    Math.floor(thumbIndex / thumbnails.columns) * thumbnails.height
                  }px`,
                }}
              />
              <span className="rounded-md bg-black/80 px-2 py-0.5 font-mono text-[11px] text-white">
                {formatTime(hover.ratio * duration)}
              </span>
            </div>
          )}

          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label={labels.seek}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
            onPointerDown={onTrackPointerDown}
            onPointerMove={onTrackPointerMove}
            onPointerUp={onTrackPointerUp}
            onPointerCancel={onTrackPointerUp}
            onPointerLeave={() => setHover(null)}
            className="group/track relative flex h-5 cursor-pointer touch-none items-center"
          >
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/20 transition-[height] duration-150 group-hover/track:h-1.5">
              <div className="absolute inset-y-0 left-0 bg-white/30" style={{ width: `${buffered * 100}%` }} />
              {hover && (
                <div className="absolute inset-y-0 left-0 bg-white/25" style={{ width: `${hover.ratio * 100}%` }} />
              )}
              <div className="absolute inset-y-0 left-0 bg-primary" style={{ width: `${progress * 100}%` }} />
            </div>
            <div
              className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-primary shadow transition-transform duration-150 group-hover/track:scale-100"
              style={{ left: `${progress * 100}%`, transform: isScrubbing ? 'translate(-50%, -50%) scale(1)' : undefined }}
            />
          </div>
        </div>

        {/* Buttons row */}
        <div className="mt-1 flex items-center gap-1 md:gap-2">
          <button type="button" onClick={togglePlay} aria-label={isPlaying ? labels.pause : labels.play} className={iconButton}>
            {isPlaying ? (
              <Pause className="size-[18px] fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 size-[18px] fill-current" aria-hidden="true" />
            )}
          </button>

          <div className="group/volume flex items-center">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={effectiveVolume === 0 ? labels.unmute : labels.mute}
              className={iconButton}
            >
              <VolumeIcon className="size-[18px]" aria-hidden="true" />
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={effectiveVolume}
              onChange={e => applyVolume(Number(e.target.value))}
              aria-label={labels.volume}
              className="player-range w-0 opacity-0 transition-all duration-200 group-hover/volume:mr-2 group-hover/volume:w-20 group-hover/volume:opacity-100 focus-visible:mr-2 focus-visible:w-20 focus-visible:opacity-100"
              style={{ '--range-fill': `${effectiveVolume * 100}%` } as CSSProperties}
            />
          </div>

          <span className="ml-1 font-mono text-[11px] tabular-nums text-white/85 md:text-xs">
            {formatTime(currentTime)} <span className="text-white/40">/</span> {formatTime(duration)}
          </span>

          <div className="ml-auto flex items-center gap-1 md:gap-2">
            {speed !== 1 && (
              <span className="hidden rounded-md border border-primary/50 px-1.5 py-0.5 font-mono text-[10px] text-primary sm:inline">
                {speed}x
              </span>
            )}
            <span className="hidden rounded-md border border-white/25 px-1.5 py-0.5 font-mono text-[10px] text-white/75 sm:inline">
              {activeSource.label}
            </span>

            <div className="relative" data-player-menu>
              <button
                type="button"
                onClick={() => {
                  setIsCompact((containerRef.current?.clientHeight ?? 400) < 320);
                  setIsSettingsOpen(open => !open);
                }}
                aria-label={labels.settings}
                aria-expanded={isSettingsOpen}
                aria-haspopup="menu"
                className={iconButton}
              >
                <Settings
                  className={`size-[18px] transition-transform duration-300 ${isSettingsOpen ? 'rotate-90' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? labels.exitFullscreen : labels.fullscreen}
              className={iconButton}
            >
              {isFullscreen ? (
                <Minimize className="size-[18px]" aria-hidden="true" />
              ) : (
                <Maximize className="size-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
