import { useEffect, useRef, useState } from 'react'
import { arts } from './visuals'
import { tiles, applied } from './skillTiles'
import { profile, about, facts, skills, projects, experience, education, certifications, achievements } from './data'

const links = [['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience'], ['Education', 'education'], ['Contact', 'contact']]

const paths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  mail: 'M3 6h18v12H3z M3 7l9 6 9-6',
  clip: 'M9 4h6v3H9z M7 5H5v16h14V5h-2 M9 12h6 M9 16h4',
  flow: 'M4 4h7v6H4z M13 14h7v6h-7z M7.5 10v4h5.5 M17 14v-4h-3',
  loop: 'M20 12a8 8 0 01-14 5.3 M4 12a8 8 0 0114-5.3 M18 3v4h-4 M6 21v-4h4',
  term: 'M3 5h18v14H3z M7 10l3 2-3 2 M12 15h5',
  download: 'M12 4v11 M7 11l5 5 5-5 M5 20h14',
  pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  list: 'M9 6h11 M9 12h11 M9 18h11 M4 6l1 1 2-2 M4 12l1 1 2-2 M4 18l1 1 2-2',
  doc: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h5',
  sheet: 'M4 4h16v16H4z M4 10h16 M4 15h16 M10 4v16',
}
const fills = {
  github: 'M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z',
  linkedin: 'M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.05c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.8 2.67 4.8 6.14V21h-4v-5.07c0-1.2-.02-2.76-1.68-2.76-1.68 0-1.94 1.31-1.94 2.67V21h-4V9.5z',
}
function Icon({ name, className = 'h-5 w-5' }) {
  return fills[name]
    ? <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d={fills[name]} /></svg>
    : <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { setShown(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { threshold })
    io.observe(el)
    const fallback = setTimeout(() => setShown(true), 4000)
    return () => { io.disconnect(); clearTimeout(fallback) }
  }, [threshold])
  return [ref, shown]
}

function Reveal({ children, className = '', delay = 0 }) {
  const [ref, shown] = useInView(0.08)
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition duration-700 ease-out ${shown ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'} ${className}`}>{children}</div>
}

function Section({ id, num, label, alt, children }) {
  return (
    <section id={id} className={alt ? 'border-y border-line bg-alt' : ''}>
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal className="mb-14 flex items-center gap-4">
          <span className="text-xs font-medium tracking-[0.2em] text-accent">{num}</span>
          <span className="h-px w-10 bg-line" aria-hidden="true" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-mute">{label}</span>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    ;['home', ...links.map(([, id]) => id)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  const social = [['mail', `mailto:${profile.email}`, 'Email'], ['github', profile.github, 'GitHub'], ['linkedin', profile.linkedin, 'LinkedIn']]
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-line bg-base/85 backdrop-blur' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Main">
        <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-3 font-serif text-lg">
          <span className="flex h-8 w-8 items-center justify-center border border-accent/60 text-xs font-medium text-accent">HF</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <ul className="hidden gap-7 text-sm lg:flex">
          {links.map(([label, id]) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined} className="ulink pb-1 text-mute transition hover:text-ink aria-[current=true]:text-ink">{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <a href={profile.cv} download="Hasna_Fawzy_CV.pdf" className="hidden rounded-full border border-accent/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent transition hover:bg-accent hover:text-base md:inline-block">CV</a>
          <ul className="hidden gap-4 text-mute md:flex">
            {social.map(([n, href, label]) => <li key={n}><a href={href} target={n === 'mail' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={label} className="transition hover:text-accent"><Icon name={n} className="h-[18px] w-[18px]" /></a></li>)}
          </ul>
          <button className="text-sm font-medium lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="fixed inset-x-0 top-16 h-[calc(100vh-4rem)] overflow-y-auto bg-base px-6 pt-4 lg:hidden">
          {links.map(([label, id], i) => (
            <li key={id} className="border-b border-line"><a href={`#${id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-5 font-serif text-3xl"><span>{label}</span><span className="text-xs text-accent">0{i + 1}</span></a></li>
          ))}
          <li><a href={profile.cv} download="Hasna_Fawzy_CV.pdf" onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-serif text-3xl text-accent"><span>Download CV</span><Icon name="download" className="h-6 w-6" /></a></li>
        </ul>
      )}
    </header>
  )
}

const heroFacts = [['Finalist', 'ISE Project Showcase 2026'], ['Top 12', 'Information Systems Module'], ['Year 3', 'Information Systems Engineering']]
const credentials = [
  ...certifications.map((c) => ({ title: c.title, category: 'Certification', place: c.place, status: c.status, date: c.date, note: c.note, image: c.image, alt: `Certificate: ${c.title}, ${c.place}` })),
  ...achievements.map((a) => ({ title: a.title, category: 'Project recognition', place: a.detail, status: a.image ? 'Certificate' : 'Recognition', note: a.note, image: a.image, alt: `Certificate of achievement: ${a.title}, ${a.detail}` })),
]

function HeroArt() {
  const photoRef = useRef(null)

  useEffect(() => {
    const photo = photoRef.current
    if (!photo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const section = photo.closest('#home')
        if (!section) return
        const offset = Math.max(-42, Math.min(0, section.getBoundingClientRect().top * 0.075))
        photo.style.setProperty('--portrait-shift', `${offset}px`)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame) }
  }, [])

  return (
    <div className="hero-portrait-layer">
      <div className="hero-portrait-image" ref={photoRef}>
        <img src="/hasna.jpg" alt="Portrait of Hasna Fawzy" width="799" height="1100" fetchPriority="high" decoding="async" />
      </div>
      <div className="hero-portrait-tint" aria-hidden="true" />
      <div className="hero-photo-caption" aria-hidden="true"><span>INFORMATION SYSTEMS ENGINEERING</span><i /> <span>SLIIT · COLOMBO</span></div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero-section glow relative isolate overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow hero-glow-one pointer-events-none absolute" aria-hidden="true" />
      <div className="hero-glow hero-glow-two pointer-events-none absolute" aria-hidden="true" />
      <HeroArt />
      <div className="hero-layout relative mx-auto grid min-h-[min(940px,100svh)] max-w-6xl items-center px-6 pb-24 pt-28 md:grid-cols-12 lg:gap-10">
        <div className="hero-copy relative z-10 md:col-span-9 lg:col-span-8">
          <p className="hero-enter hero-enter-one inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs"><span className="h-px w-8 bg-accent/80" aria-hidden="true" />Business Analyst Intern <span className="text-white/30">/</span> Information Systems Engineering Undergraduate</p>
          <h1 className="hero-enter hero-enter-two mt-6 max-w-[790px] font-serif text-[clamp(3.15rem,6vw,5.25rem)] leading-[.93] tracking-[-0.045em]">
            <span className="hero-title-line">Turning Business</span>
            <span className="hero-title-line">Needs Into</span>
            <span className="hero-title-line text-accent">Meaningful</span>
            <span className="hero-title-line">Technology Solutions.</span>
          </h1>
          <p className="hero-enter hero-enter-three mt-6 max-w-[37rem] text-base leading-7 text-[#c0c8d7] sm:mt-7 sm:text-lg sm:leading-8">I am a third-year Information Technology undergraduate at SLIIT, specialising in Information Systems Engineering, with an interest in Business Analysis and technology-driven solutions.</p>
          <div className="hero-enter hero-enter-four mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
            <a href="#projects" className="hero-button group inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-7 py-3.5 text-sm font-semibold text-base shadow-[0_12px_34px_-14px_rgba(108,158,255,0.85)] transition hover:-translate-y-0.5 hover:bg-[#a7c2ff]">View My Projects <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></a>
            <a href="#contact" className="hero-button-secondary inline-flex min-h-12 items-center justify-center border border-white/25 bg-[#080d16]/30 px-7 py-3.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-accent/70 hover:text-accent">Contact Me</a>
          </div>
          <a href={profile.cv} download="Hasna_Fawzy_CV.pdf" className="hero-enter hero-enter-four mt-3 inline-flex items-center gap-2 px-1 py-2 text-sm font-medium text-mute transition hover:text-accent">Download CV <Icon name="download" className="h-4 w-4" /></a>
          <p className="hero-enter hero-enter-four mt-7 inline-flex items-center gap-3 text-xs text-white/75 sm:text-sm"><span className="hero-availability-dot" aria-hidden="true" />Open to Business Analyst Internship Opportunities</p>
          <dl className="hero-enter hero-enter-four mt-9 grid max-w-[37rem] grid-cols-3 gap-3 border-t border-white/15 pt-5 sm:mt-10 sm:gap-5 sm:pt-6">
            {heroFacts.map(([t, d]) => (
              <div key={t}><dt className="font-serif text-2xl text-ink sm:text-3xl">{t}</dt><dd className="mt-1 max-w-[9rem] text-[10px] leading-snug text-mute sm:text-xs">{d}</dd></div>
            ))}
          </dl>
          <ul className="hero-enter hero-enter-four mt-6 flex items-center gap-6 text-sm text-mute">
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-accent"><Icon name="linkedin" className="h-4 w-4" />LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-accent"><Icon name="github" className="h-4 w-4" />GitHub</a></li>
            <li className="hidden sm:block">Colombo, Sri Lanka</li>
          </ul>
        </div>
        <div className="hero-visual-entry relative z-0 md:col-span-5"><HeroArt /></div>
      </div>
      <div className="hero-bottom-rule pointer-events-none absolute inset-x-0 bottom-0" aria-hidden="true" />
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 right-8 z-20 hidden items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/60 transition hover:text-accent md:flex">Scroll to explore<span className="cue block h-6 w-px bg-accent" aria-hidden="true" /></a>
    </section>
  )
}

function About() {
  return (
    <Section id="about" num="01" label="About me" alt>
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-6">
          <h2 className="text-3xl leading-snug sm:text-4xl">Understand the business problem first, then shape the <span className="italic text-accent">system solution.</span></h2>
          <div className="mt-8 space-y-5 leading-relaxed text-mute">{about.map((p) => <p key={p}>{p}</p>)}</div>
        </Reveal>
        <Reveal delay={120} className="md:col-span-5 md:col-start-8">
          {facts.map(([k, v]) => (
            <div key={k} className="border-t border-line py-5">
              <p className="text-xs uppercase tracking-[0.18em] text-accent">{k}</p>
              <p className="mt-2 text-ink/90">{v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

function SkillCard({ s }) {
  const [ref, shown] = useInView(0.12)
  return (
    <div ref={ref} data-play={shown} className={`bg-base p-8 transition duration-700 hover:bg-alt ${shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${s.wide ? 'md:col-span-2' : ''}`}>
      <div className="flex items-center gap-4">
        <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-line text-accent">
          <span className="ping absolute inset-0 rounded-xl border border-accent/50" aria-hidden="true" />
          <Icon name={s.icon} className="h-5 w-5" />
        </span>
        <h3 className="font-serif text-2xl">{s.group}</h3>
      </div>
      <ul className={`mt-6 grid gap-x-8 text-mute ${s.wide ? 'sm:grid-cols-3 lg:grid-cols-5' : 'sm:grid-cols-2'}`}>
        {s.items.map((it, j) => (
          <li key={it} style={{ transitionDelay: `${150 + j * 70}ms` }} className={`border-t border-line py-2.5 text-sm transition duration-500 hover:text-ink ${shown ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>{it}</li>
        ))}
      </ul>
    </div>
  )
}

const isDark = (hex) => { const n = parseInt(hex, 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) < 90 }

function TileGrid() {
  const [ref, shown] = useInView(0.1)
  return (
    <ul ref={ref} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {tiles.map((t, i) => {
        const hex = t.si ? (isDark(t.si.hex) ? 'E5E9F0' : t.si.hex) : null
        return (
          <li key={t.label} className="group rounded-2xl border border-line bg-card/70 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_14px_30px_-18px_rgba(108,158,255,0.7)]">
            <div style={{ transitionDelay: `${i * 40}ms` }} className={`flex h-full flex-col items-center justify-center gap-3 px-3 py-6 text-center transition duration-500 ${shown ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
              {t.si
                ? <svg viewBox="0 0 24 24" className="h-9 w-9 transition duration-300 group-hover:scale-110" fill={`#${hex}`} role="img" aria-label={t.label}><path d={t.si.path} /></svg>
                : <span style={{ color: t.color }} className="transition duration-300 group-hover:scale-110"><Icon name={t.icon} className="h-9 w-9" /></span>}
              <span className="text-sm font-medium">{t.label}</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Skills() {
  return (
    <Section id="skills" num="02" label="Business analysis skills">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8"><TileGrid /></div>
        <Reveal delay={120} className="lg:col-span-4">
          <div className="h-full rounded-3xl border border-line bg-card/70 p-8 shadow-[0_20px_60px_-35px_rgba(108,158,255,0.5)]">
            <h3 className="font-serif text-2xl">Where I've applied them</h3>
            <ul className="mt-7 space-y-6">
              {applied.map((a) => (
                <li key={a.skill}>
                  <p className="font-medium">{a.skill}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">{a.projects.map((p) => <li key={p} className="rounded-full border border-line px-3 py-1 text-xs text-mute transition hover:border-accent hover:text-accent">{p}</li>)}</ul>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-line pt-4 text-xs leading-relaxed text-mute/70">Based on the contributions listed in my project case studies.</p>
          </div>
        </Reveal>
      </div>
      <Reveal className="mb-6 mt-20"><p className="text-xs font-medium uppercase tracking-[0.2em] text-mute">Full skill list</p></Reveal>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {skills.map((s) => <SkillCard key={s.group} s={s} />)}
      </div>
    </Section>
  )
}

function Visual({ p }) {
  const [ref, shown] = useInView(0.2)
  const [idx, setIdx] = useState(0)
  const Art = p.art ? arts[p.art] : null
  const imgs = p.images || (p.image ? [{ src: p.image, alt: p.imageAlt || `Screenshot of the ${p.title} website`, label: '' }] : [])
  const cur = imgs[idx]
  const kind = p.video ? 'Screen recording' : imgs.length ? 'Screenshot' : 'Illustration'
  return (
    <figure ref={ref} data-play={shown}>
      <div className="group/img relative overflow-hidden rounded-2xl border border-line bg-card shadow-[0_20px_60px_-30px_rgba(108,158,255,0.35)] transition duration-500 hover:border-accent/50">
        <div className="img-reveal aspect-[16/9] w-full" data-shown={shown}>
          {p.video ? (
            <video controls preload="metadata" poster={imgs[0]?.src} className="h-full w-full bg-base object-cover" aria-label={`Screen recording of ${p.title}`}><source src={p.video} type="video/mp4" /></video>
          ) : cur ? (
            <a href={cur.src} target="_blank" rel="noopener noreferrer" className="block h-full w-full" aria-label={`Open full-size image: ${cur.label || p.title}`}>
              <img key={cur.src} src={cur.src} alt={cur.alt} loading="lazy" className="rise h-full w-full object-cover object-top transition duration-700 ease-out group-hover/img:scale-105" />
            </a>
          ) : (
            <div className="h-full w-full transition duration-700 ease-out group-hover/img:scale-105">{Art && <Art />}</div>
          )}
          {!p.video && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/50 via-transparent to-transparent" aria-hidden="true" />}
        </div>
      </div>
      {!p.video && imgs.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose screenshot">
          {imgs.map((im, i) => (
            <button key={im.src} type="button" onClick={() => setIdx(i)} aria-pressed={i === idx} className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${i === idx ? 'border-accent bg-accent/15 text-accent' : 'border-line text-mute hover:border-accent hover:text-accent'}`}>{im.label}</button>
          ))}
        </div>
      )}
      <figcaption className="mt-3 text-xs text-mute/70">{imgs.length || p.video ? `${kind}${imgs.length > 1 && cur?.label ? ` (${cur.label})` : ''} of the ${p.title} website.` : 'Illustration inspired by the project topic, not a screenshot.'}</figcaption>
    </figure>
  )
}

function Project({ p, i }) {
  const flip = i % 2 === 1
  return (
    <article className="group grid gap-10 border-t border-line py-14 md:grid-cols-12 md:gap-14 md:py-20">
      <Reveal className={`md:col-span-6 ${flip ? 'md:order-2' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <span className="font-serif text-7xl leading-none text-accent/30 transition duration-500 group-hover:text-accent/60 md:text-8xl">0{i + 1}</span>
          {p.achievement && <span className="max-w-[14rem] rounded-full border border-accent/60 px-4 py-1.5 text-right text-[11px] font-medium uppercase tracking-wider text-accent">{p.achievement}</span>}
        </div>
        <p className="mt-8 text-xs uppercase tracking-[0.18em] text-accent">{p.category}</p>
        <h3 className="mt-3 text-3xl leading-tight sm:text-4xl">{p.title}</h3>
        {p.subtitle && <p className="mt-1 text-mute">{p.subtitle}</p>}
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
          <div><dt className="text-mute/70">My role</dt><dd className="font-medium">{p.role}</dd></div>
          {p.when && <div><dt className="text-mute/70">Year</dt><dd className="font-medium">{p.when}</dd></div>}
        </dl>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-mute">{p.summary}</p>
        <h4 className="mt-9 text-xs font-medium uppercase tracking-[0.18em]">My contributions</h4>
        <ul className="mt-3 max-w-xl">{p.points.map((pt) => <li key={pt} className="border-t border-line py-3 text-mute transition-all duration-300 last:border-b hover:border-l-2 hover:border-l-accent hover:pl-3 hover:text-ink">{pt}</li>)}</ul>
        {p.tech.length > 0 && (
          <div className="mt-7">
            <h4 className="text-xs font-medium uppercase tracking-[0.18em]">Technologies</h4>
            <ul className="mt-3 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border border-line px-3.5 py-1 text-sm text-mute transition hover:border-accent hover:text-accent">{t}</li>)}</ul>
          </div>
        )}
      </Reveal>
      <Reveal delay={120} className={`order-first md:order-none md:col-span-6 ${flip ? 'md:order-1' : ''}`}><div className="md:sticky md:top-28"><Visual p={p} /></div></Reveal>
    </article>
  )
}

function Projects() {
  return (
    <Section id="projects" num="03" label="Featured projects" alt>
      <Reveal className="-mt-4 mb-6 max-w-2xl"><h2 className="text-4xl leading-tight sm:text-5xl">Four projects, <span className="italic text-accent">analysed and documented.</span></h2></Reveal>
      {projects.map((p, i) => <Project key={p.title} p={p} i={i} />)}
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" num="04" label="Professional experience">
      <ol className="relative border-l border-line pl-8 md:pl-12">
        {experience.map((e) => (
          <Reveal key={e.role}>
            <li className="relative grid gap-4 pb-16 last:pb-0 md:grid-cols-12 md:gap-10">
              <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-base md:-left-[53px]" aria-hidden="true" />
              <div className="md:col-span-4">
                <p className="text-sm text-accent">{e.period}</p>
                <h3 className="mt-2 text-2xl leading-tight">{e.role}</h3>
                <p className="mt-1 text-mute">{e.company}</p>
              </div>
              <ul className="md:col-span-8">{e.points.map((pt) => <li key={pt} className="border-t border-line py-3 text-mute">{pt}</li>)}</ul>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" num="05" label="Education" alt>
      <ol className="relative border-l border-line pl-8 md:pl-12">
        {education.map((e, i) => (
          <Reveal key={e.title}>
            <li className="relative grid gap-4 pb-14 md:grid-cols-12 md:gap-10">
              <span className={`absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-alt md:-left-[53px] ${i === 0 ? 'bg-accent' : 'bg-mute'}`} aria-hidden="true" />
              <div className="md:col-span-4">
                <p className="font-serif text-3xl text-accent">{e.period}</p>
                {e.status && <p className="mt-2 inline-block border border-accent/60 px-3 py-1 text-xs uppercase tracking-wider text-accent">{e.status}</p>}
              </div>
              <div className="md:col-span-8">
                <h3 className="text-2xl leading-snug">{e.title}</h3>
                {e.detail && <p className="mt-1 text-ink/90">{e.detail}</p>}
                <p className="mt-1 text-mute">{e.place}</p>
                {e.results && <ul className="mt-4 flex flex-wrap gap-2">{e.results.map((r) => <li key={r} className="border border-line px-3 py-1 text-sm text-mute">{r}</li>)}</ul>}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Achievements() {
  return (
    <Section id="achievements" num="06" label="Certificates and achievements">
      <Reveal className="mb-10 max-w-2xl">
        <h2 className="text-4xl leading-tight sm:text-5xl">Certificates and <span className="italic text-accent">project recognition.</span></h2>
      </Reveal>
      <div className="grid gap-x-10 md:grid-cols-2">
        {credentials.map((c, i) => (
          <Reveal key={`${c.category}-${c.title}`} delay={i * 70} className="border-t border-line py-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{c.category}</p>
              <span className="border border-line px-3 py-1 text-[10px] uppercase tracking-wider text-mute">{c.status}</span>
            </div>
            <h3 className="mt-4 font-serif text-2xl leading-snug sm:text-3xl">{c.title}</h3>
            <p className="mt-2 text-sm text-mute">{c.place}{c.date ? ` · ${c.date}` : ''}</p>
            {c.note && <p className="mt-3 text-sm leading-relaxed text-mute">{c.note}</p>}
            {c.image && (
              <a href={c.image} target="_blank" rel="noopener noreferrer" className="group mt-5 block border border-line transition hover:border-accent">
                <img src={c.image} alt={c.alt} loading="lazy" className="w-full" />
                <span className="flex items-center justify-between border-t border-line px-4 py-3 text-sm text-mute transition group-hover:text-accent">View full certificate <Icon name="arrow" className="h-4 w-4 -rotate-45" /></span>
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

const fieldClass = 'w-full rounded-xl border border-line bg-base/60 px-4 py-3 text-ink placeholder:text-mute/60 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nReply to: ${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus(`Your email app should open with the message ready to send. If it does not, please email me directly at ${profile.email}.`)
  }
  const items = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: 'mail' },
    { label: 'LinkedIn', value: 'hasna-f-05a8172b1', href: profile.linkedin, icon: 'linkedin', ext: true },
    { label: 'GitHub', value: 'github.com/hasnafawzy8-spec', href: profile.github, icon: 'github', ext: true },
    { label: 'Location', value: profile.location, icon: 'pin' },
  ]
  return (
    <section id="contact" className="glow relative overflow-hidden border-t border-line bg-alt">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_top,black,transparent_85%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="mb-10 flex items-center gap-4"><span className="text-xs font-medium tracking-[0.2em] text-accent">07</span><span className="h-px w-10 bg-line" aria-hidden="true" /><span className="text-xs font-medium uppercase tracking-[0.2em] text-mute">Contact</span></div>
          <h2 className="max-w-3xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">Let's Connect and Create <span className="italic text-accent">Meaningful Solutions.</span></h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">Open to Business Analyst internship and entry-level opportunities in Sri Lanka.</p>
        </Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal delay={80} className="lg:col-span-5">
            <ul className="space-y-3">
              {items.map((it) => {
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-base text-accent"><Icon name={it.icon} className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-mute">{it.label}</span>
                      <span className="block break-words text-ink">{it.value}</span>
                    </span>
                    {it.href && <Icon name="arrow" className="h-4 w-4 shrink-0 text-accent opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />}
                  </>
                )
                const cls = 'group flex items-center gap-4 rounded-2xl border border-line bg-card/60 px-5 py-4 transition'
                return (
                  <li key={it.label}>
                    {it.href
                      ? <a href={it.href} {...(it.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} hover:border-accent/60 hover:bg-card`}>{inner}</a>
                      : <div className={cls}>{inner}</div>}
                  </li>
                )
              })}
            </ul>
            <a href={profile.cv} download="Hasna_Fawzy_CV.pdf" className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-base transition hover:bg-ink">Download CV <Icon name="download" className="h-4 w-4" /></a>
          </Reveal>
          <Reveal delay={160} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-card/70 p-6 shadow-[0_20px_60px_-35px_rgba(108,158,255,0.5)] sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">Name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={onChange} placeholder="Your name" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder="your@email.com" className={fieldClass} />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
                <textarea id="message" name="message" required rows={6} value={form.message} onChange={onChange} placeholder="Tell me about your project or opportunity..." className={`${fieldClass} resize-y`} />
              </div>
              <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-base transition hover:bg-ink">Send Message <Icon name="arrow" className="h-4 w-4" /></button>
              {status && <p role="status" className="mt-5 text-sm leading-relaxed text-mute">{status}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
        <div className="blueprint absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <Nav />
      <main><Hero /><About /><Skills /><Projects /><Experience /><Education /><Achievements /><Contact /></main>
      <footer className="border-t border-line bg-base px-6 py-10 text-center text-sm text-mute">
        <p>{profile.title}</p>
      </footer>
    </>
  )
}
