import { useEffect, useRef, type RefObject } from 'react';
import { OgreDance } from '../lib/ogreDance';

type OgreDancerProps = {
  audioRef: RefObject<HTMLAudioElement | null>;
};

function colsForWidth(width: number) {
  return width > 0 && width < 640 ? 58 : 76;
}

export function OgreDancer({ audioRef }: OgreDancerProps) {
  const preRef = useRef<HTMLPreElement | null>(null);

  useEffect(() => {
    const el = preRef.current;
    if (!el) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cols = colsForWidth(window.innerWidth);
    const dancer = OgreDance.mount(el, {
      mode: 'color',
      bg: 'transparent',
      bpm: 104,
      cols,
      rows: 46,
      fps: 20,
      fit: true,
      clock: () => {
        const audio = audioRef.current;
        if (audio && !audio.paused && Number.isFinite(audio.currentTime)) {
          return audio.currentTime;
        }
        return performance.now() / 1000;
      },
    });

    function syncMotion() {
      if (motion.matches) {
        dancer.stop();
        dancer.render();
      } else {
        dancer.start();
      }
    }

    syncMotion();
    motion.addEventListener('change', syncMotion);

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const next = colsForWidth(el.clientWidth || window.innerWidth);
            if (next !== cols) {
              cols = next;
              dancer.set({ cols });
            }
          })
        : null;
    observer?.observe(el);

    return () => {
      motion.removeEventListener('change', syncMotion);
      observer?.disconnect();
      dancer.stop();
    };
  }, [audioRef]);

  return (
    <div className="ogre-stage" aria-hidden="true">
      <pre ref={preRef} className="ogre-ascii ogre-stage-figure" />
    </div>
  );
}
