import { useEffect, useRef, useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useDialog } from '../lib/useDialog';

export interface LightboxItem {
  src: string;
  title: string;
  label: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
  /** Noun used in the footer count, e.g. "3 of 9 credentials" */
  itemNoun: string;
}

const minScale = 1;
const maxScale = 5;
const initialView = { scale: 1, x: 0, y: 0 };

const clampScale = (scale: number) => Math.min(Math.max(scale, minScale), maxScale);

const navButtonClass =
  'absolute z-30 rounded-full border border-white/10 bg-on-background/40 p-3 text-white backdrop-blur-md transition-all hover:bg-primary sm:p-4 md:p-6';
const zoomButtonClass =
  'rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-40';

const Lightbox = ({ items, index, onIndexChange, itemNoun }: LightboxProps) => {
  const [view, setView] = useState(initialView);
  const stageRef = useRef<HTMLDivElement>(null);
  const item = index === null ? undefined : items[index];
  const isOpen = item !== undefined;

  const show = (nextIndex: number | null) => {
    setView(initialView);
    onIndexChange(nextIndex);
  };
  const close = () => show(null);
  const step = (direction: 1 | -1) => {
    if (index !== null) show((index + direction + items.length) % items.length);
  };
  const zoomBy = (delta: number) =>
    setView((prev) => {
      const scale = clampScale(prev.scale + delta);
      return scale === minScale ? initialView : { ...prev, scale };
    });

  const dialogRef = useDialog<HTMLDivElement>(isOpen, close);

  // React attaches wheel listeners as passive, so preventDefault needs a native one.
  useEffect(() => {
    const stage = stageRef.current;
    if (!isOpen || !stage) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = stage.getBoundingClientRect();
      const mouseX = event.clientX - rect.left - rect.width / 2;
      const mouseY = event.clientY - rect.top - rect.height / 2;

      setView((prev) => {
        const scale = clampScale(prev.scale + (event.deltaY > 0 ? -0.2 : 0.2));
        if (scale === minScale) return initialView;
        const factor = scale / prev.scale - 1;
        return {
          scale,
          x: prev.x - (mouseX - prev.x) * factor,
          y: prev.y - (mouseY - prev.y) * factor,
        };
      });
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {item && index !== null && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') step(1);
            if (event.key === 'ArrowLeft') step(-1);
          }}
          className="fixed inset-0 z-200 flex flex-col bg-on-background/98 outline-none backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/5 p-4 sm:p-6 md:p-8">
            <div className="flex min-w-0 flex-col">
              <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.4em] text-accent">{item.label}</span>
              <h2 className="text-base font-bold uppercase italic tracking-tighter text-white sm:text-xl">{item.title}</h2>
            </div>
            <div className="flex shrink-0 items-center gap-3 sm:gap-4 md:gap-8">
              <div className="hidden items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/60 lg:flex" aria-hidden="true">
                <span>Scroll to Zoom</span>
                <span>•</span>
                <span>Drag to Pan</span>
              </div>
              <div className="flex items-center gap-1 rounded-xl bg-white/5 p-2 sm:gap-2">
                <button type="button" onClick={() => zoomBy(-0.5)} disabled={view.scale <= minScale} aria-label="Zoom out" className={zoomButtonClass}>
                  <ZoomOut size={18} />
                </button>
                <span className="w-12 text-center font-mono text-xs text-white/70">{Math.round(view.scale * 100)}%</span>
                <button type="button" onClick={() => zoomBy(0.5)} disabled={view.scale >= maxScale} aria-label="Zoom in" className={zoomButtonClass}>
                  <ZoomIn size={18} />
                </button>
              </div>
              <button type="button" onClick={close} aria-label="Close viewer" className="rounded-full border border-white/10 p-3 text-white transition-all hover:bg-red-500/20 sm:p-4">
                <X />
              </button>
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden" ref={stageRef}>
            <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 md:p-10 lg:p-20">
              {items.length > 1 && (
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={`${navButtonClass} left-3 sm:left-5 md:left-8`}>
                  <ChevronLeft />
                </button>
              )}

              <div className="pointer-events-none flex h-full w-full items-center justify-center overflow-hidden">
                <m.img
                  key={item.src}
                  src={item.src}
                  alt={item.title}
                  drag={view.scale > minScale}
                  dragElastic={0}
                  dragMomentum={false}
                  onDragEnd={(_event, info) =>
                    setView((prev) => ({ ...prev, x: prev.x + info.offset.x, y: prev.y + info.offset.y }))
                  }
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: view.scale, x: view.x, y: view.y }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className={`pointer-events-auto max-h-full max-w-full select-none object-contain shadow-2xl ${view.scale > minScale ? 'cursor-grab active:cursor-grabbing' : ''}`}
                  draggable={false}
                  decoding="async"
                />
              </div>

              {items.length > 1 && (
                <button type="button" onClick={() => step(1)} aria-label="Next image" className={`${navButtonClass} right-3 sm:right-5 md:right-8`}>
                  <ChevronRight />
                </button>
              )}
            </div>
          </div>

          <div className="relative z-30 border-t border-white/5 bg-on-background/90 p-4 text-center backdrop-blur-xl sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/70" aria-live="polite">
              {index + 1} of {items.length} {itemNoun}
            </p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
