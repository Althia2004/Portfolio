'use client';

import { ArrowUp, Menu, Moon, Sun, X } from 'lucide-react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig, motion } from 'framer-motion';
import { ThemeProvider, useTheme } from 'next-themes';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { navigation, profile } from '@/data/config';

export function Providers({ children }: { children: ReactNode }) {
  return <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </ThemeProvider>;
}

export function Navigation() {
  const [active, setActive] = useState('home');
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const progress = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const elements = navigation.map((name) => document.getElementById(name.toLowerCase())).filter((section) => section !== null);
    let frame = 0;
    function update() {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const percent = distance > 0 ? Math.min(1, window.scrollY / distance) : 0;
      if (progress.current) progress.current.style.transform = 'scaleX(' + percent + ')';
      setScrolled(window.scrollY > 600);
      const section = percent >= 0.995
        ? elements.at(-1)
        : elements.findLast((item) => item.getBoundingClientRect().top <= 145);
      if (section) setActive(section.id);
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', scroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', scroll);
    };
  }, []);
  return <>
    <div ref={progress} className="scroll-progress" aria-hidden="true" />
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="nav-inner">
        <a href="#home" className="wordmark" onClick={() => setExpanded(false)}><span className="brand-mark" aria-hidden="true">a<span>.</span></span>{profile.brand}</a>
        <nav id="main-navigation" className={expanded ? 'nav-links expanded' : 'nav-links'} aria-label="Main navigation">
          {navigation.map((name) => {
            const id = name.toLowerCase();
            return <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setExpanded(false)}>{name}</a>;
          })}
        </nav>
        <div className="nav-controls">
          <button className="icon-button theme-button" type="button" aria-label="Toggle light and dark theme" onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}><Sun size={19} className="sun-icon" /><Moon size={19} className="moon-icon" /></button>
          <button ref={menuButton} className="icon-button menu-button" type="button" aria-controls="main-navigation" aria-expanded={expanded}
            aria-label={expanded ? 'Close navigation' : 'Open navigation'} onClick={() => setExpanded(!expanded)}>{expanded ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
    {scrolled && <a href="#home" className="icon-button top-button" aria-label="Back to top"><ArrowUp size={21} /></a>}
  </>;
}

export function PageMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ anchors: true, duration: 0.85, syncTouch: false });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);

      const entrance = gsap.from('.hero-copy > *', { y: 17, opacity: 0, stagger: 0.085, duration: 0.78, clearProps: 'transform,opacity' });
      gsap.to('.hero-sky', { yPercent: 9, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, { y: 24, opacity: 0.48, duration: 0.75, clearProps: 'transform,opacity',
          scrollTrigger: { trigger: element, start: 'top 94%' } });
      });
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((element) => {
        const end = Number(element.dataset.count);
        const state = { value: end >= 2000 ? end - 8 : 0 };
        gsap.to(state, { value: end, duration: 1, snap: { value: 1 },
          scrollTrigger: { trigger: element, start: 'top 93%', once: true },
          onUpdate: () => { element.textContent = String(state.value); } });
      });
      const magnets = [...document.querySelectorAll<HTMLElement>('[data-magnet]')].map((element) => {
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const rect = element.getBoundingClientRect();
          gsap.to(element, { x: (event.clientX - rect.left - rect.width / 2) * 0.12,
            y: (event.clientY - rect.top - rect.height / 2) * 0.18, duration: 0.28, overwrite: true });
        };
        const reset = () => { gsap.to(element, { x: 0, y: 0, duration: 0.35, overwrite: true }); };
        element.addEventListener('pointermove', move);
        element.addEventListener('pointerleave', reset);
        return () => {
          element.removeEventListener('pointermove', move);
          element.removeEventListener('pointerleave', reset);
          gsap.killTweensOf(element);
          gsap.set(element, { clearProps: 'transform' });
        };
      });
      return () => {
        entrance.revert();
        magnets.forEach((clean) => clean());
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => match.revert();
  }, []);
  return null;
}

export function RotatingRole() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let interval = 0;
    function sync() {
      window.clearInterval(interval);
      if (media.matches) setIndex(0);
      else interval = window.setInterval(() => setIndex((current) => (current + 1) % profile.roles.length), 2950);
    }
    sync();
    media.addEventListener('change', sync);
    return () => { window.clearInterval(interval); media.removeEventListener('change', sync); };
  }, []);
  return <div className="rotating-role"><span className="sr-only">{profile.title}</span>
    <motion.span key={index} aria-hidden="true" initial={{ opacity: 0.35 }} animate={{ opacity: 1 }}>{profile.roles[index]}</motion.span>
  </div>;
}

