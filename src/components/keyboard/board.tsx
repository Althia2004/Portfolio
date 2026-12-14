'use client';

import { ChibiScene, type ChibiSceneApi } from '@chibi3d/runtime';
import { useEffect, useMemo, useRef } from 'react';
import { createKeyboardScene, resolveAsset } from './scene';

export default function Board({ compact, pressed, select, hover, fail }: {
  compact: boolean; pressed: number | null; select: (index: number) => void;
  hover: (index: number | null) => void; fail: () => void;
}) {
  const api = useRef<ChibiSceneApi>(null);
  const scene = useMemo(() => createKeyboardScene(compact), [compact]);
  useEffect(() => {
    if (pressed === null) return;
    const key = scene.keys[pressed];
    const runtime = api.current;
    if (!runtime) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    runtime.transitionNodeTo(key.nodeId, key.pressedStateId, { duration: reduce ? 0 : 0.085, ease: 'easeInOut' });
    runtime.setMaterial(key.cap, { emissive: '#06d1ef', emissiveIntensity: 0.47 });
    return () => {
      runtime.transitionNodeTo(key.nodeId, 'base', { duration: reduce ? 0 : 0.13, ease: 'easeInOut' });
      runtime.setMaterial(key.cap, { emissiveIntensity: 0 });
    };
  }, [pressed, scene]);

  return <div aria-hidden="true" className="board-canvas">
    <ChibiScene document={scene.doc} api={api} resolveAsset={resolveAsset}
      style={{ width: '100%', height: '100%' }} dpr={[0.75, 1.35]} transparent orbit={false}
      pointerTargets={scene.targets} onError={fail}
      onEvent={(event) => {
        if (event.type === 'contextLost') fail();
      }}
      onPointerEvent={(event) => {
        const index = scene.targets.indexOf(event.nodeId);
        if (event.type === 'hoverExit') hover(null);
        if (index < 0) return;
        if (event.type === 'hoverEnter') hover(index);
        if (event.type === 'pointerDown') select(index);
      }} />
  </div>;
}

