import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { ProjectScreenshot } from '../types/portfolio';

interface ImageLightboxProps {
  screenshots: ProjectScreenshot[];
  index: number | null;
  projectTitle: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ImageLightbox({
  screenshots,
  index,
  projectTitle,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const isOpen = index !== null && screenshots.length > 0;

  useEffect(() => {
    if (!isOpen || index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % screenshots.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, index, screenshots.length, onClose, onChangeIndex]);

  if (!isOpen || index === null) return null;

  const current = screenshots[index];
  if (!current) return null;

  const prev = () => onChangeIndex((index - 1 + screenshots.length) % screenshots.length);
  const next = () => onChangeIndex((index + 1) % screenshots.length);

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col justify-between bg-black/92 backdrop-blur-sm p-4 sm:p-6 animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot viewer`}
      onClick={onClose}
    >
      {/* Top header */}
      <div
        className="flex items-center justify-between gap-4 text-white/90"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-[13.5px] min-w-0 truncate">
          <span className="font-display font-semibold text-white">{projectTitle}</span>
          <span className="text-white/40" aria-hidden="true">·</span>
          <span className="text-white/80 truncate">{current.label}</span>
          <span className="font-mono-code text-[12px] text-white/50 tabular-nums shrink-0">
            {index + 1} / {screenshots.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen viewer"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {screenshots.length > 1 && (
          <button
            type="button"
            onClick={prev}
            aria-label="Previous screenshot"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors mr-4 shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="max-w-[1200px] max-h-full w-full flex flex-col items-center justify-center min-h-0">
          {current.mediaType === 'video' ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={`${projectTitle} — ${current.label}`}
              className="max-h-[70vh] w-auto max-w-full rounded-xl border border-white/15 bg-black shadow-2xl animate-panel-swap"
            />
          ) : (
            <img
              key={current.src}
              src={current.src}
              alt={`${projectTitle} — ${current.label}`}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl border border-white/15 bg-white shadow-2xl animate-panel-swap"
            />
          )}
          <p className="mt-4 text-[13.5px] leading-relaxed text-white/75 text-center max-w-2xl">
            {current.caption}
          </p>
        </div>

        {screenshots.length > 1 && (
          <button
            type="button"
            onClick={next}
            aria-label="Next screenshot"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-4 shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Thumbnail strip */}
      <div
        className="flex items-center justify-center gap-2 overflow-x-auto pb-1"
        onClick={(e) => e.stopPropagation()}
      >
        {screenshots.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => onChangeIndex(i)}
            aria-label={`View ${shot.label}`}
            className={`relative w-20 h-12 rounded-md overflow-hidden border transition-all shrink-0 ${
              i === index
                ? 'border-[#3B82F6] opacity-100 scale-[1.03]'
                : 'border-white/15 opacity-55 hover:opacity-90'
            }`}
          >
            <img
              src={shot.mediaType === 'video' && shot.poster ? shot.poster : shot.src}
              alt={shot.label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            {shot.mediaType === 'video' && (
              <span
                className="absolute inset-0 flex items-center justify-center bg-black/35 text-white"
                aria-hidden="true"
              >
                <Play className="w-4 h-4 fill-white" />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
