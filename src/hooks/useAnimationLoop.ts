import { useEffect, useRef } from 'react';

export function useAnimationLoop(
  isRunning: boolean,
  onTick: (dtSeconds: number) => void
): void {
  const cbRef = useRef(onTick);
  cbRef.current = onTick;

  useEffect(() => {
    if (!isRunning) return;
    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      cbRef.current(dt);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isRunning]);
}
