'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Grid3X3, Keyboard, Volume2, VolumeX } from 'lucide-react';
import { skills } from '@/data/skills';

const Board = dynamic(() => import('./board'), { ssr: false, loading: () => <div className="board-canvas board-loading" role="status">Loading keyboard…</div> });

export function Skills() {
  const host = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);
  const audio = useRef<AudioContext | null>(null);
  const [canRender, setCanRender] = useState(false);
  const [compact, setCompact] = useState(false);
  const [useGrid, setUseGrid] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sound, setSound] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [pressed, setPressed] = useState<number | null>(null);
  const fail = useCallback(() => setFailed(true), []);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const observe = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const gl = document.createElement('canvas').getContext('webgl2');
      setCanRender(Boolean(gl));
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      observe.disconnect();
    }, { rootMargin: '220px' });
    const media = window.matchMedia('(max-width: 560px)');
    const resize = () => setCompact(media.matches);
    resize();
    media.addEventListener('change', resize);
    observe.observe(element);
    return () => {
      observe.disconnect();
      media.removeEventListener('change', resize);
      window.clearTimeout(timer.current);
      void audio.current?.close();
    };
  }, []);

  const select = useCallback((index: number) => {
    setSelected(index);
    setPressed(index);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPressed(null), 175);
    if (!sound || !window.AudioContext) return;
    const context = audio.current ??= new AudioContext();
    void context.resume().catch(() => undefined);
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const now = context.currentTime;
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(185, now);
    oscillator.frequency.exponentialRampToValueAtTime(65, now + 0.035);
    envelope.gain.setValueAtTime(0.055, now);
    envelope.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    oscillator.connect(envelope).connect(context.destination);
    oscillator.start();
    oscillator.stop(now + 0.055);
  }, [sound]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey ||
        (target instanceof HTMLElement && (target.isContentEditable || target.closest('input, textarea, select, [role="dialog"]')))) return;
      const bounds = host.current?.getBoundingClientRect();
      if (!bounds || bounds.top >= window.innerHeight || bounds.bottom <= 0) return;
      const index = skills.findIndex((skill) => skill.shortcut === event.key.toUpperCase());
      if (index >= 0) select(index);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [select]);

  const showBoard = canRender && !failed && !useGrid;
  const current = selected === null ? null : skills[selected];
  return <div ref={host} className="skills-console panel">
    <div className="console-bar">
      <span><Keyboard size={19} aria-hidden /> Skills keyboard</span>
      <div className="actions">
        {canRender && !failed && <button className="button subtle" type="button" aria-pressed={useGrid} onClick={() => { setHovered(null); setUseGrid(!useGrid); }}><Grid3X3 size={16} /> {useGrid ? '3D view' : 'List view'}</button>}
        <button className="icon-button" type="button" aria-label="Keyboard sound" aria-pressed={sound} onClick={() => setSound(!sound)}>{sound ? <Volume2 size={19} /> : <VolumeX size={19} />}</button>
      </div>
    </div>
    {showBoard && <Board key={String(compact)} compact={compact} pressed={pressed} select={select} hover={setHovered} fail={fail} />}
    <div className={showBoard ? 'skill-grid keyboard-alternative' : 'skill-grid'} aria-label="Technology keys">
      {skills.map((skill, index) => <button key={skill.name} type="button" className="skill-key"
        title={skill.name} aria-label={skill.name + ', shortcut ' + skill.shortcut}
        aria-pressed={selected === index} data-pressed={pressed === index} onClick={() => select(index)}>
        <span>{skill.label}</span><kbd>{skill.shortcut}</kbd>
      </button>)}
    </div>
    <div className="skill-readout">
      <span className="eyebrow">{hovered !== null ? skills[hovered].name : current?.category ?? 'Explore the stack'}</span>
      <div aria-live="polite"><h3>{current?.name ?? 'Pick a key to get started'}</h3>
        <p>{current?.description ?? 'Tap a key or press its letter or number while the keyboard is in view.'}</p></div>
    </div>
  </div>;
}

