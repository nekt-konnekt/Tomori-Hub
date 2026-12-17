import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Lock, Mail, Menu, MessageCircle, X } from 'lucide-react';
import { SEOHead } from './components/SEOHead';

const whatsapp = 'https://wa.me/2349024545849';
type Project = {
  name: string;
  repo: string;
  category: string;
  mark: string;
  description: string;
  repoUrl: string;
  repoPublic: boolean;
  liveUrl: string;
  tone: string;
  image?: string;
  imageAlt?: string;
};

const projects: Project[] = [
  { name: 'BillBuddy', repo: 'billbuddy', category: 'Fintech product', mark: 'BB', description: 'Split any bill with anyone. Work out who owes what, track who has paid, and send the breakdown on WhatsApp. No sign-up to try.', repoUrl: 'https://github.com/nekt-konnekt/billbuddy', repoPublic: false, liveUrl: 'https://billbuddy.life', tone: 'green' },
  { name: 'Ilé', repo: 'ile-android', category: 'Mobile systems', mark: 'ILÉ', description: 'An Android-first, local-first personal operating environment. A calmer home for apps, focus, schedules, tasks and everyday controls.', repoUrl: 'https://github.com/nekt-konnekt/ile-android', repoPublic: false, liveUrl: '', tone: 'lime' },
  { name: 'Auditor', repo: 'Auditor', category: 'Developer tools', mark: 'AUDIT', description: 'Website and source-code intelligence for shipping with confidence. Inspect website security signals, repository hygiene and code risks, then turn findings into actionable reports.', repoUrl: 'https://github.com/nekt-konnekt/Auditor', repoPublic: true, liveUrl: 'https://get-auditor.vercel.app', tone: 'blue' },
  { name: 'PRYV8', repo: 'pryv8', category: 'Marketplace', mark: 'P8', description: 'A private conversation marketplace concept connecting verified adults for paid one-to-one conversations and companionship.', repoUrl: 'https://github.com/nekt-konnekt/pryv8', repoPublic: true, liveUrl: 'https://pryv8.vercel.app', tone: 'violet' },
  { name: 'Aurora', repo: 'Aurora-', category: 'AI productivity', mark: 'AURORA', description: 'An ambient AI voice-note workspace with a floating recorder, offline transcription, persona profiles, a live transcript editor and cloud sync.', repoUrl: 'https://github.com/nekt-konnekt/Aurora-', repoPublic: true, liveUrl: 'https://aurora-alpha-steel.vercel.app', tone: 'peach' },
  { name: 'Stackwisely', repo: 'tech-stack-explorer', category: 'Developer tools', mark: 'STACK', description: 'Technology-stack intelligence for building and mapping your architecture, declaring relationships and reviewing evidence without confusing reachability with production health.', repoUrl: 'https://github.com/nekt-konnekt/tech-stack-explorer', repoPublic: false, liveUrl: 'https://stack-wisely.vercel.app', tone: 'blue' },
  { name: 'Ada', repo: 'ada', category: 'Professional workflow', mark: 'ADA', description: 'A real-time note-to-document workspace for doctors and lawyers. Write naturally and let Ada structure the information into a professional document you can review and edit.', repoUrl: 'https://github.com/nekt-konnekt/ada', repoPublic: true, liveUrl: 'https://ada-nekt-s-projects.vercel.app', tone: 'rose' },
  { name: 'Akani', repo: 'akani-design-lab', category: 'Design intelligence', mark: 'AKANI', description: 'An AI design-intelligence system that studies why great work succeeds and transfers those principles into a different product context.', repoUrl: 'https://github.com/nekt-konnekt/akani-design-lab', repoPublic: true, liveUrl: 'https://akani-design-lab.vercel.app', tone: 'orange' },
  { name: 'PU Captain', repo: 'PU-Captain', category: 'Civic technology', mark: 'PU', description: 'An offline-first field app for polling-unit teams to log voter status, report incidents and send emergency alerts, then sync with a live coordination dashboard when connectivity returns.', repoUrl: 'https://github.com/nekt-konnekt/PU-Captain', repoPublic: true, liveUrl: '', image: 'https://raw.githubusercontent.com/nekt-konnekt/PU-Captain/main/PU-Captain/icons/icon-512.png', imageAlt: 'PU Captain app icon', tone: 'green' },
  { name: 'FieldOS', repo: 'FieldOS', category: 'Field operations', mark: 'FIELD', description: 'An offline-first field-operations platform for task assignment, field execution, synchronization and command-centre visibility. Built around the realities of teams working on the ground.', repoUrl: 'https://github.com/nekt-konnekt/FieldOS', repoPublic: true, liveUrl: 'https://fieldos-topaz.vercel.app', tone: 'green' },
  { name: 'Danfo Rush: Gidi Drift', repo: 'Danfo-Rush-Gidi-Drift', category: 'Game', mark: 'DANFO', description: 'An endless Lagos danfo-driving runner. Dodge traffic, drift past Keke Napeps, upgrade your bus and take on the streets of Lagos.', repoUrl: 'https://github.com/nekt-konnekt/Danfo-Rush-Gidi-Drift', repoPublic: false, liveUrl: 'https://danfo-rush.vercel.app', image: 'https://danfo-rush.vercel.app/icon-512.png', imageAlt: 'Danfo Rush app icon', tone: 'yellow' },
  { name: "Landlord's House", repo: 'Landlord-s-House', category: 'Game', mark: '₦100M', description: 'A humorous Nigerian property-management simulator. Inherit a compound, handle demanding tenants, survive NEPA and broken pumps, collect rent and build a real-estate empire.', repoUrl: 'https://github.com/nekt-konnekt/Landlord-s-House', repoPublic: false, liveUrl: 'https://landlords-house.vercel.app', image: 'https://landlords-house.vercel.app/icon.svg', imageAlt: "Landlord's House app icon", tone: 'orange' },
  { name: 'Who Knows Naija?', repo: 'Who-knows-naija', category: 'Game', mark: 'NAIJA', description: 'A fast Nigerian trivia game spanning music, food, geography, slang, history and pop culture.', repoUrl: 'https://github.com/nekt-konnekt/Who-knows-naija', repoPublic: false, liveUrl: 'https://who-knows-naija.vercel.app', image: 'https://who-knows-naija.vercel.app/icon.svg', imageAlt: 'Who Knows Naija app icon', tone: 'green' },
  { name: 'SAYNAIJA', repo: 'SayNaija', category: 'Civic technology', mark: 'SAY', description: 'A public suggestion box for Nigerians to share what should exist, change or improve in the country. People can publish ideas anonymously or by name, then vote, comment and share.', repoUrl: 'https://github.com/nekt-konnekt/SayNaija', repoPublic: false, liveUrl: 'https://saynaija.vercel.app', image: 'https://saynaija.vercel.app/og-image.jpg', imageAlt: 'SAYNAIJA Open Graph artwork', tone: 'blue' },
  { name: 'Agba', repo: 'agba-brain', category: 'AI business systems', mark: 'AGBA', description: 'An AI operating brain for businesses. It receives reports, maintains governed company memory, detects important changes and briefs leadership on risks, anomalies and priorities.', repoUrl: 'https://github.com/nekt-konnekt/agba-brain', repoPublic: true, liveUrl: 'https://agba.work', image: 'https://raw.githubusercontent.com/nekt-konnekt/agba-brain/main/web/agba-logo.svg', imageAlt: 'Agba logo', tone: 'violet' },
  { name: 'Spacia', repo: 'Spacia', category: 'AI visualization', mark: 'SPACIA', description: 'An AI-powered visualization engine to help people see furniture, real-estate staging and construction materials in context before they buy, build or sell.', repoUrl: 'https://github.com/nekt-konnekt/Spacia', repoPublic: false, liveUrl: 'https://spacia-beta.vercel.app', image: 'https://spacia-beta.vercel.app/og-image.jpg', imageAlt: 'Spacia Open Graph artwork', tone: 'peach' },
  { name: 'Oju', repo: 'Oju', category: 'Construction intelligence', mark: 'OJU', description: 'Construction intelligence by Agba: an AI employee for construction businesses that reads project information, understands the work and surfaces what needs attention.', repoUrl: 'https://github.com/nekt-konnekt/Oju', repoPublic: true, liveUrl: 'https://oju-agba.vercel.app', tone: 'orange' },
  { name: 'PNIGL', repo: 'PNIGL', category: 'Trust infrastructure', mark: 'PNI', description: 'A phone-number identity graph: an opt-in business identity, verification and trust network designed for Nigerian phone numbers.', repoUrl: 'https://github.com/nekt-konnekt/PNIGL', repoPublic: false, liveUrl: '', tone: 'blue' }
];

const EMAIL = 'tomoriolakunle@gmail.com';
const GITHUB = 'https://github.com/nekt-konnekt';
const X_URL = 'https://x.com/tomori_olakunle';

const NAV: [string, string][] = [
  ['#perspective', 'Perspective'],
  ['#capabilities', 'Capabilities'],
  ['#work', 'Work'],
  ['#about', 'About'],
];

const STACK = ['TypeScript', 'React', 'Python', 'Tailwind CSS', 'Vite', 'Vercel', 'GitHub', 'Claude', 'Cursor'];

/** Adds a one-time reveal animation as elements scroll into view. Content stays visible if JS or IntersectionObserver is unavailable. */
function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('js');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => { io.disconnect(); root.classList.remove('js'); };
  }, []);
}

function useLagosClock() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const time = useLagosClock();
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Tomori Olakunle — top">
          <span className="brand-glyph" aria-hidden="true">T</span>
          <span className="brand-name">tomori<span className="brand-dot">.</span>olakunle</span>
        </a>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className={open ? 'open' : ''} aria-label="Main navigation">
          {NAV.map(([href, label], i) => (
            <a key={href} href={href} onClick={() => setOpen(false)}><span>{String(i + 1).padStart(2, '0')}</span>{label}</a>
          ))}
          <a className="header-contact" href="#contact" onClick={() => setOpen(false)}>Let's talk</a>
        </nav>
        <div className="header-clock" aria-label={`Lagos local time ${time}`}><i className="pulse" />LAGOS {time} WAT</div>
      </div>
    </header>
  );
}

function SectionLabel({ children, index }: { children: React.ReactNode; index?: string }) {
  return <div className="section-label">{index && <b>{index}</b>}<span>{children}</span></div>;
}

function Terminal({ projectCount }: { projectCount: number }) {
  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar"><i /><i /><i /><span>tomori@lagos — profile</span></div>
      <pre className="terminal-body">
        <span className="t-line" style={{ ['--d' as string]: '0.2s' }}><span className="t-prompt">~ $</span> whoami</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '0.6s' }}>Tomori Olakunle</span>
        <span className="t-line" style={{ ['--d' as string]: '1.0s' }}><span className="t-prompt">~ $</span> cat profile.json</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '1.4s' }}>{'{'}</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '1.55s' }}>{'  '}<span className="t-key">"role"</span>: <span className="t-str">"Product thinker &amp; developer"</span>,</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '1.7s' }}>{'  '}<span className="t-key">"base"</span>: <span className="t-str">"Lagos, Nigeria"</span>,</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '1.85s' }}>{'  '}<span className="t-key">"focus"</span>: [<span className="t-str">"product"</span>, <span className="t-str">"design"</span>,</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '2.0s' }}>{'            '}<span className="t-str">"software"</span>, <span className="t-str">"systems"</span>],</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '2.15s' }}>{'  '}<span className="t-key">"projects"</span>: <span className="t-num">{projectCount}</span>,</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '2.3s' }}>{'  '}<span className="t-key">"stack"</span>: [<span className="t-str">"TypeScript"</span>, <span className="t-str">"React"</span>, <span className="t-str">"Python"</span>]</span>
        <span className="t-line t-out" style={{ ['--d' as string]: '2.45s' }}>{'}'}</span>
        <span className="t-line" style={{ ['--d' as string]: '2.9s' }}><span className="t-prompt">~ $</span> <span className="cursor" /></span>
      </pre>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const wide = project.imageAlt?.includes('Open Graph');
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article className={`project-card tone-${project.tone} reveal`}>
      <div className="project-visual">
        {project.image && !imageFailed ? (
          <img className={wide ? 'img-cover' : 'img-icon'} src={project.image} alt={project.imageAlt || project.name} loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <div className="project-mark"><strong>{project.mark}</strong></div>
        )}
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-card-body">
        <div className="project-meta">
          <span className="project-cat"><i />{project.category}</span>
          <span className="project-repo" title={project.repoPublic ? 'Public repository' : 'Private repository'}>
            {project.repoPublic ? <Github size={12} /> : <Lock size={12} />}{project.repoPublic ? 'public' : 'private'}
          </span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-actions">
          {project.liveUrl
            ? <a className="act-live" href={project.liveUrl} target="_blank" rel="noreferrer">Open live app <ArrowUpRight size={14} /></a>
            : <span className="act-off">No public demo</span>}
          {project.repoPublic
            ? <a className="act-src" href={project.repoUrl} target="_blank" rel="noreferrer">Source <Github size={13} /></a>
            : <span className="act-off">Source private</span>}
        </div>
      </div>
    </article>
  );
}

type Filter = 'all' | 'live' | 'open';

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="copy-email"
      onClick={async () => {
        try { await navigator.clipboard.writeText(EMAIL); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${EMAIL}`; }
      }}
      aria-label="Copy email address"
    >
      <span>{EMAIL}</span>{copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}

function App() {
  useReveal();
  const [filter, setFilter] = useState<Filter>('all');
  const liveCount = projects.filter((p) => p.liveUrl).length;
  const openCount = projects.filter((p) => p.repoPublic).length;
  const shown = useMemo(
    () => projects.filter((p) => filter === 'all' || (filter === 'live' ? p.liveUrl : p.repoPublic)),
    [filter],
  );
  const filters: [Filter, string, number][] = [['all', 'All', projects.length], ['live', 'Live apps', liveCount], ['open', 'Open source', openCount]];

  return (
    <>
      <SEOHead
        title="Tomori Olakunle — Product Thinker & Developer"
        description="Tomori Olakunle is a product thinker and developer based in Lagos, Nigeria. He works across product strategy, design, software development and business systems."
        path="/"
        type="profile"
        schema={{
          '@type': 'ProfilePage',
          name: 'Tomori Olakunle',
          url: 'https://tomori-olakunle.vercel.app/',
          mainEntity: {
            '@type': 'Person',
            name: 'Tomori Olakunle',
            jobTitle: 'Product Thinker & Developer',
            url: 'https://tomori-olakunle.vercel.app/',
            homeLocation: { '@type': 'Place', name: 'Lagos, Nigeria' },
            sameAs: [GITHUB, X_URL],
          },
        }}
      />
      <div id="top" />
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker"><i className="pulse" /> Product thinker · Developer · Lagos, Nigeria</div>
              <h1>I turn messy <em>problems</em> into useful systems<span className="period">.</span></h1>
              <p className="hero-intro">I work at the intersection of product thinking, design and software development — making complex ideas clearer, and turning them into things people can actually use.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#work">View the work <ArrowRight size={16} /></a>
                <a className="btn btn-ghost" href="#perspective">How I think</a>
              </div>
            </div>
            <Terminal projectCount={projects.length} />
          </div>
          <div className="wrap">
            <div className="stats">
              <div><strong>{projects.length}</strong><span>Projects</span></div>
              <div><strong>{liveCount}</strong><span>Live apps</span></div>
              <div><strong>{openCount}</strong><span>Open-source repos</span></div>
              <div><strong>NG</strong><span>Built in Lagos</span></div>
            </div>
          </div>
        </section>

        <section className="statement" id="perspective">
          <div className="wrap statement-grid">
            <SectionLabel index="01">The perspective</SectionLabel>
            <div className="reveal">
              <h2>Good products start with a better understanding of the <span>problem.</span></h2>
              <p>I’m interested in why things work the way they do: where people get stuck, what makes a process unnecessarily difficult, and what a more useful experience could look like.</p>
              <p>That curiosity shapes how I approach product decisions, interfaces, workflows and the software behind them.</p>
            </div>
          </div>
        </section>

        <section className="capabilities wrap" id="capabilities">
          <SectionLabel index="02">Where I work</SectionLabel>
          <div className="capability-heading reveal">
            <h2>Thinking across the whole product.</h2>
            <p>Not just how something looks or how it is built, but whether it solves the right problem and makes sense in the real world.</p>
          </div>
          <div className="capability-grid">
            {[
              ['01', 'Product thinking', 'Problem framing, user needs, opportunity assessment, product direction and prioritisation.'],
              ['02', 'Product design', 'Information architecture, user flows, interaction design and clear, practical interfaces.'],
              ['03', 'Software development', 'Turning product requirements into working web applications, integrations and digital tools.'],
              ['04', 'Business systems', 'Understanding operational processes and designing systems that make work easier to manage.'],
            ].map(([n, title, copy]) => (
              <article className="capability reveal" key={n}>
                <span className="cap-n">{n}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="stack reveal" aria-label="Tools and technologies">
            <span className="stack-label">Tools &amp; technologies</span>
            <ul>{STACK.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="wrap">
            <SectionLabel index="03">Selected work &amp; experiments</SectionLabel>
            <div className="work-heading reveal">
              <h2>Ideas made <em>tangible.</em></h2>
              <p>A growing body of work across AI, business systems, developer tools, civic technology, field operations and play. Each project starts with a question worth exploring.</p>
            </div>
            <div className="work-bar">
              <div className="filters" role="tablist" aria-label="Filter projects">
                {filters.map(([key, label, n]) => (
                  <button key={key} role="tab" aria-selected={filter === key} className={filter === key ? 'filter active' : 'filter'} onClick={() => setFilter(key)}>
                    {label}<span>{n}</span>
                  </button>
                ))}
              </div>
              <span className="work-count">{shown.length} / {projects.length} PROJECTS</span>
            </div>
            <div className="project-grid">
              {shown.map((project) => <ProjectCard key={project.repo} project={project} index={projects.indexOf(project)} />)}
            </div>
          </div>
        </section>

        <section className="approach" id="approach">
          <div className="wrap">
            <SectionLabel index="04">How I approach the work</SectionLabel>
            <h2 className="reveal">Clarity before complexity.</h2>
            <ol className="pipeline">
              {[
                ['Understand the context', 'Look at the people, constraints, incentives and existing process before proposing a solution.'],
                ['Make the problem concrete', 'Separate symptoms from causes. Define what needs to change and how we will recognise progress.'],
                ['Design the right response', 'Choose the simplest approach that can solve the real problem without creating unnecessary friction.'],
                ['Build, test and improve', 'Move from assumptions to something people can use. Learn from what happens and keep refining.'],
              ].map(([title, copy], i) => (
                <li className="step reveal" key={title} style={{ ['--i' as string]: i }}>
                  <span className="step-node"><b>{String(i + 1).padStart(2, '0')}</b></span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about wrap" id="about">
          <SectionLabel index="05">A little context</SectionLabel>
          <div className="about-grid">
            <h2 className="reveal">Curious by nature. <em>Practical by choice.</em></h2>
            <div className="reveal">
              <p>I’m Tomori Olakunle, based in Lagos, Nigeria. My experience and interests span product, operations, business systems, design and software development.</p>
              <p>I enjoy working through difficult problems, learning unfamiliar domains and building the technical depth required to bring ambitious ideas to life. I’m especially interested in products shaped by the realities of African markets and the people who use them.</p>
              <p>I value clear thinking, honest evidence, thoughtful execution and useful outcomes over noise.</p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-inner">
            <SectionLabel index="06">Have a good problem?</SectionLabel>
            <h2 className="reveal">Let's make <em>something useful.</em></h2>
            <p>For product conversations, collaborations, consulting or interesting problems worth exploring.</p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${EMAIL}`}><Mail size={16} /> Send an email</a>
              <a className="btn btn-ghost" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
              <CopyEmail />
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#top" aria-label="Back to top"><span className="brand-glyph" aria-hidden="true">T</span><span className="brand-name">tomori<span className="brand-dot">.</span>olakunle</span></a>
          <p>Lagos, Nigeria · Built with React, Vite &amp; Tailwind · Hosted on Vercel</p>
          <div className="social-links">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href={X_URL} target="_blank" rel="noreferrer" aria-label="X"><span>𝕏</span></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={17} /></a>
            <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={17} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
