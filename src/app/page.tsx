import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Award, ChevronDown, Code2, Download, FileText, Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import { about, organizations, profile, studies } from '@/data/config';
import { certificates, experience } from '@/data/experience';
import { projects } from '@/data/projects';
import { hasAsset, imageAssets } from '@/lib/assets';
import { siteUrl } from '@/lib/site';
import { contactConfigured } from '@/lib/contact';
import { Navigation, PageMotion, RotatingRole } from '@/components/layout/shell';
import { Skills } from '@/components/keyboard/skills';
import { Certificates, Projects, Tags } from '@/components/sections/media';
import { ContactForm } from '@/components/sections/contact-form';

const stars = Array.from({ length: 40 }, (_, index) => ({
  x: ((index * 73 + 21) % 101), y: ((index * 53 + 14) % 97), delay: (index % 13) * -0.53,
}));

function Socials() {
  return <div className="social-links">
    <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
    <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
  </div>;
}

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} className="section container" aria-labelledby={id + '-title'}>
    <div className="section-heading" data-reveal><p className="eyebrow section-label">{label}</p><h2 id={id + '-title'}>{title}</h2></div>
    {children}
  </section>;
}

export default function Home() {
  const portrait = hasAsset(profile.portrait);
  const resume = hasAsset(profile.resume);
  const screenshots = Object.fromEntries(projects.map(({ id }) => [id, imageAssets('projects/' + id)]));
  const certificateImages = Object.fromEntries(certificates.flatMap(({ id }) => {
    const image = imageAssets('certificates').find((path) => path.split('/').at(-1)?.split('.')[0] === id);
    return image ? [[id, image]] : [];
  }));
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name: profile.fullName,
    jobTitle: profile.title, url: siteUrl, email: 'mailto:' + profile.email,
    sameAs: [profile.github, profile.linkedin, profile.previousSite],
    address: { '@type': 'PostalAddress', addressLocality: 'Panabo City', addressRegion: 'Davao del Norte', addressCountry: 'PH' },
    affiliation: { '@type': 'CollegeOrUniversity', name: profile.university },
    knowsAbout: profile.specializations,
    image: portrait && siteUrl ? new URL(profile.portrait, siteUrl).href : undefined,
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
    <a href="#main" className="skip-link">Skip to content</a>
    <Navigation />
    <main id="main">
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-sky" aria-hidden="true">
          {stars.map((star, index) => <i key={index} style={{ left: star.x + '%', top: star.y + '%', animationDelay: star.delay + 's' }} />)}
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-intro"><Code2 size={17} aria-hidden /> Hello world, I’m Althia.</p>
            <h1 id="hero-title">Building technology.<br /><span>Making life simpler.</span></h1>
            <RotatingRole />
            <p className="hero-description">{profile.description}</p>
            <div className="actions hero-actions">
              <a className="button primary" href="#projects" data-magnet>Explore my work <ArrowRight size={17} /></a>
              <Link className="button secondary" href={resume ? '/resume' : '#resume'}>View résumé <ArrowUpRight size={16} /></Link>
              <a className="button subtle" href="#contact">Contact me</a>
            </div>
            <Socials />
          </div>
          <div className="hero-visual">
            <div className="portrait-orbit">
              <div className="orbit orbit-outer" aria-hidden="true"><i /></div>
              <div className="orbit orbit-inner" aria-hidden="true"><i /></div>
              <div className="portrait-ring">
                <div className="portrait">
                  {portrait ? <Image src={profile.portrait} alt={'Portrait of ' + profile.fullName} fill sizes="(max-width: 560px) 200px, 284px" preload />
                    : <span role="img" aria-label="Althia Gimarino initials placeholder">AG</span>}
                </div>
              </div>
              <span className="orbit-cross" aria-hidden="true">+</span>
            </div>
            <div className="hero-identity">
              <strong>{profile.name}</strong>
              <span><MapPin size={14} /> {profile.location}</span>
              <span className="availability" aria-label={profile.availability}><i /> Open to opportunities</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About"><ArrowDown size={17} /><span>Scroll to explore</span></a>
        </div>
      </section>

      <Section id="about" label="About" title="A developer with a practical focus.">
        <div className="about-grid">
          <div className="about-copy" data-reveal>{about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="stats-grid" data-reveal>
            {[[experience[0].hours, 'Internship hours at Advanced Infinit'], [experience.length, 'Internship experiences'], [projects.length, 'Featured projects'], [profile.graduation, 'Expected graduation']].map(([number, label]) =>
              <div className="panel stat" key={label}><strong data-count={number} aria-hidden="true">{number}</strong><span className="sr-only">{number} </span><span>{label}</span></div>)}
          </div>
        </div>
      </Section>

      <Section id="experience" label="Experience" title="Where I’ve worked.">
        <div className="timeline" data-reveal>
          {experience.map((item, index) => <details key={item.company} className="panel experience-card" open={index === 0}>
            <summary>
              <div><span className="meta">{item.period}{item.location ? ' · ' + item.location : ''}</span>
                <h3>{item.role}</h3><p>{item.company}</p></div>
              <ChevronDown size={22} className="timeline-chevron" />
            </summary>
            <div className="experience-content">
              {item.hours && <a href="#certificate-advanced-infinit" className="text-link"><Award size={17} /> {item.hours} hours completed <ArrowUpRight size={15} /></a>}
              <Tags items={item.stack} />
              <div className="experience-groups">{item.groups.map((group) => <div key={group.title}><h4>{group.title}</h4>
                <ul className="feature-list">{group.items.map((task) => <li key={task}>{task}</li>)}</ul></div>)}</div>
            </div>
          </details>)}
        </div>
      </Section>

      <Section id="skills" label="Skills" title="Tools I build with."><Skills /></Section>
      <Section id="projects" label="Projects" title="Selected work."><Projects images={screenshots} /></Section>

      <Section id="education" label="Education & activities" title="Beyond the code.">
        <div className="education-grid" data-reveal>
          <article className="panel education">
            <GraduationCap className="section-icon" size={28} /><p className="meta">2023–Present · Expected graduation {profile.graduation}</p>
            <h3>{profile.degree}</h3><p>{profile.university} · {profile.standing}</p>
            <Tags items={studies} />
          </article>
          <div className="organization-list">{organizations.map((organization) => <article className="panel education" key={organization.title}>
            <p className="meta">2024</p><h3>{organization.title}</h3><p>{organization.description}</p>
          </article>)}</div>
        </div>
      </Section>

      <Section id="certifications" label="Certifications" title="Training and seminars."><Certificates images={certificateImages} /></Section>

      <Section id="resume" label="Résumé" title="My experience at a glance.">
        <div className="panel resume-panel" data-reveal>
          <span className="certificate-icon"><FileText size={25} /></span>
          <div><h3>{profile.fullName}</h3><p>{resume ? 'Experience, education, projects, and technical skills.' : 'The updated two-page résumé PDF is pending.'}</p></div>
          <div className="actions">
            {resume ? <><Link href="/resume" className="button primary">View résumé <ArrowUpRight size={17} /></Link>
              <a className="button secondary" href={profile.resume} download>Download PDF <Download size={17} /></a></>
              : <Link href="/resume" className="button secondary">Résumé page <ArrowUpRight size={17} /></Link>}
          </div>
        </div>
      </Section>

      <Section id="contact" label="Contact" title="Let’s build something meaningful.">
        <div className="contact-grid">
          <div className="contact-copy" data-reveal><p>Have a project, opportunity, or idea in mind? I’d love to hear from you.</p>
            <a className="text-link" href={'mailto:' + profile.email}><Mail size={18} /> {profile.email}</a><Socials />
          </div>
          <ContactForm configured={contactConfigured()} />
        </div>
      </Section>
    </main>
    <footer className="site-footer"><div className="container footer-inner">
      <a className="wordmark" href="#home"><span className="brand-mark" aria-hidden="true">a<span>.</span></span>{profile.brand}</a>
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="https://github.com/Naresh-Khatri/3d-portfolio" target="_blank" rel="noreferrer">Keyboard source <ArrowUpRight size={14} /></a>
    </div></footer>
    <PageMotion />
  </>;
}

