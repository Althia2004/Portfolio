'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, ImageIcon, Minus, Plus } from 'lucide-react';
import { categories, projects } from '@/data/projects';
import { certificates } from '@/data/experience';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';

export function Tags({ items }: { items: readonly string[] }) {
  if (!items.length) return null;
  return <ul className="tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function Gallery({ images, index, setIndex }: {
  images: { src: string; alt: string }[]; index: number; setIndex: (index: number) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const reduced = useReducedMotion();
  const active = images[index];
  function step(direction: number) {
    setIndex((index + direction + images.length) % images.length);
    setZoom(1);
  }
  function onKey(event: KeyboardEvent) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  }
  return <div className="gallery" onKeyDown={onKey}>
    <div className="gallery-window" data-lenis-prevent>
      <motion.div key={active.src} className="gallery-image" style={{ width: (zoom * 100) + '%', height: (zoom * 100) + '%' }}
        initial={{ opacity: reduced ? 1 : 0.45 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.24 }}>
        <Image src={active.src} alt={active.alt} fill sizes={zoom === 1 ? '(max-width: 760px) 95vw, 1000px' : Math.round(1000 * zoom) + 'px'} />
      </motion.div>
    </div>
    <div className="gallery-controls">
      <div className="actions">
        <button type="button" className="icon-button" aria-label="Previous image" disabled={images.length < 2} onClick={() => step(-1)}><ArrowLeft size={18} /></button>
        <span aria-live="polite">{index + 1} / {images.length}</span>
        <button type="button" className="icon-button" aria-label="Next image" disabled={images.length < 2} onClick={() => step(1)}><ArrowRight size={18} /></button>
      </div>
      <div className="actions">
        <button type="button" className="icon-button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}><Minus size={18} /></button>
        <span>{Math.round(zoom * 100)}%</span>
        <button type="button" className="icon-button" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => setZoom(zoom + 0.5)}><Plus size={18} /></button>
      </div>
    </div>
  </div>;
}

function ProjectCard({ project, images }: { project: typeof projects[number]; images: string[] }) {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<'details' | 'gallery'>('details');
  const opener = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  return <motion.article className="project-card panel" layout={reduced ? false : 'position'} exit={{ opacity: 0 }}
    transition={reduced ? { duration: 0 } : undefined}>
    <div className="project-cover">
      {images[0] ? <Image src={images[0]} alt={project.title + ' interface'} fill sizes="(max-width: 680px) 92vw, (max-width: 1050px) 46vw, 380px" />
        : <div className="missing-media"><ImageIcon size={26} /><span>{project.note ?? 'Screenshots pending'}</span></div>}
    </div>
    <div className="project-body">
      <span className="eyebrow">{project.category}</span>
      <h3>{project.title}</h3><p>{project.description}</p>
      <Tags items={project.stack} />
      <Dialog onOpenChange={(open) => { if (!open) setIndex(0); }}>
        <div className="project-actions">
          <DialogTrigger asChild><button className="button quiet" onClick={(event) => { opener.current = event.currentTarget; setView('details'); }} type="button">Project details <ArrowUpRight size={15} /></button></DialogTrigger>
          {images.length > 0 && <DialogTrigger asChild><button className="button quiet" onClick={(event) => { opener.current = event.currentTarget; setView('gallery'); }} type="button">Screenshots <ImageIcon size={15} /></button></DialogTrigger>}
          {project.live && <a className="button quiet" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
          {project.github && <a className="button quiet" href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>}
        </div>
        <DialogContent className={view === 'gallery' ? 'dialog-gallery' : ''} onCloseAutoFocus={(event) => {
          if (opener.current?.isConnected) { event.preventDefault(); opener.current.focus({ preventScroll: true }); }
        }}>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{project.description}</DialogDescription>
          {view === 'details' && <><ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><Tags items={project.stack} /></>}
          {images.length > 0 && <Gallery images={images.map((src, slide) => ({ src, alt: project.title + ' screenshot ' + (slide + 1) }))} index={index} setIndex={setIndex} />}
        </DialogContent>
      </Dialog>
    </div>
  </motion.article>;
}

export function Projects({ images }: { images: Record<string, string[]> }) {
  const [filter, setFilter] = useState<string>('All Projects');
  const visible = projects.filter((project) => filter === 'All Projects' || project.category === filter);
  return <>
    <div className="filter-bar" aria-label="Filter projects">
      {['All Projects', ...categories].map((category) =>
        <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <p className="sr-only" role="status">{visible.length} projects</p>
    <div className="project-grid">
      <AnimatePresence initial={false}>
        {visible.map((project) => <ProjectCard key={project.id} project={project} images={images[project.id] ?? []} />)}
      </AnimatePresence>
    </div>
  </>;
}

export function Certificates({ images }: { images: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const opener = useRef<HTMLButtonElement>(null);
  const available = certificates.filter((item) => images[item.id]);
  const certificate = available[active];
  return <Dialog>
    <div className="certificate-grid">
      {certificates.map((item) => <article className="panel certificate" key={item.id} id={'certificate-' + item.id}>
        {images[item.id] ? <DialogTrigger asChild><button className="certificate-thumb" type="button"
          aria-label={'Preview ' + item.title} onClick={(event) => { opener.current = event.currentTarget; setActive(available.indexOf(item)); }}>
          <Image src={images[item.id]} alt="" fill sizes="(max-width: 680px) 90vw, 360px" /></button></DialogTrigger>
          : <span className="certificate-icon"><Award size={23} /></span>}
        <span className="meta">{item.issued}</span>
        <h3>{item.title}</h3><p>{item.issuer}</p>
        {item.note && <p>{item.note}</p>}
        {!images[item.id] && <span className="asset-note">Certificate image pending</span>}
      </article>)}
    </div>
    {certificate && <DialogContent className="dialog-gallery" onCloseAutoFocus={(event) => {
      if (opener.current?.isConnected) { event.preventDefault(); opener.current.focus({ preventScroll: true }); }
    }}>
      <DialogTitle>{certificate.title}</DialogTitle>
      <DialogDescription>{certificate.issuer} · {certificate.issued}</DialogDescription>
      <Gallery images={available.map((item) => ({ src: images[item.id], alt: item.title }))} index={active} setIndex={setActive} />
    </DialogContent>}
  </Dialog>;
}

