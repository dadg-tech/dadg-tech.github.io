import { useEffect, useRef } from 'react';

export function useAudioBeat(active: boolean) {
  const graph = useRef<{ context: AudioContext; analyser: AnalyserNode } | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const beat = useRef(0);

  // Called from the same user gesture that starts playback.
  function prepareAudio(audio: HTMLAudioElement) {
    if (!graph.current && typeof AudioContext !== 'undefined') {
      let context: AudioContext | null = null;
      try {
        context = new AudioContext();
        const analyser = context.createAnalyser();
        analyser.fftSize = 128;
        analyser.connect(context.destination);
        context.createMediaElementSource(audio).connect(analyser);
        graph.current = { context, analyser };
      } catch {
        if (context) void context.close().catch(() => {});
        // Leave ordinary media playback available when Web Audio is unavailable.
        return;
      }
    }

    const context = graph.current?.context;
    if (context && context.state !== 'running') {
      void context.resume().catch(() => {});
    }
  }

  useEffect(() => {
    return () => {
      if (graph.current) {
        void graph.current.context.close().catch(() => {});
        graph.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!active || !graph.current) return;
    const { context, analyser } = graph.current;
    const hero = heroRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const bins = new Uint8Array(analyser.frequencyBinCount);
    let frame = 0;

    function sample() {
      if (context.state === 'running') {
        analyser.getByteFrequencyData(bins);
        const bass = Math.max(bins[0], bins[1]);
        const mids = (bins[2] + bins[3] + bins[4] + bins[5]) / 4;
        beat.current = (bass * 0.65 + mids * 0.35) / 255;
      } else {
        beat.current = 0;
      }
      hero?.style.setProperty('--ogre-beat', beat.current.toFixed(3));
      frame = window.requestAnimationFrame(sample);
    }

    function syncMotion() {
      window.cancelAnimationFrame(frame);
      beat.current = 0;
      hero?.style.removeProperty('--ogre-beat');
      if (!motion.matches) frame = window.requestAnimationFrame(sample);
    }

    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => {
      motion.removeEventListener('change', syncMotion);
      window.cancelAnimationFrame(frame);
      beat.current = 0;
      hero?.style.removeProperty('--ogre-beat');
    };
  }, [active]);

  return { beat, heroRef, prepareAudio };
}
