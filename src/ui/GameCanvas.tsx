import { useEffect, useRef } from 'react';
import type Phaser from 'phaser';

export function GameCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    let instance: Phaser.Game | null = null;
    const target = containerRef.current;
    if (!target) return;

    void import('../game/createGame').then(({ createGame }) => {
      if (!active || !target) return;
      instance = createGame(target);
    });

    return () => {
      active = false;
      if (instance) {
        instance.destroy(true);
        instance = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center overflow-hidden"
      aria-label="Căn phòng 2D tương tác"
    />
  );
}
