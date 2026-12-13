import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, Github, Mail, Menu, MessageCircle, X } from 'lucide-react';
import { INITIAL_PROJECTS, Project } from './data/projects';
import { SEOHead } from './components/SEOHead';
import { StackIcon } from './components/StackIcons';
import { ThinkingView } from './components/ThinkingView';
import { Link } from './components/Link';
import { PUCaptainDemo } from './views/PUCaptainDemo';

type Route = '/' | '/work' | '/lab' | '/ideas' | '/thinking' | '/about';

const EMAIL = 'Tomoriolakunle@gmail.com';
const WHATSAPP = 'https://wa.me/2347079925455';
const GITHUB = 'https://github.com/nekt-konnekt';
const X_URL = 'https://x.com/tomori_olakunle';

const accentFor: Record<string, string> = {
  billbuddy: 'yellow',
  introdex: 'turquoise',
  opsloop: 'blue',
  stoqi: 'green',
  'pu-captain': 'green',
  ibere: 'yellow',
  agba: 'turquoise',
  iyali: 'pink',
  notify: 'blue',
  konnekt: 'green',
  'oga-at-dtop': 'yellow',
  nektbooks: 'blue',
  'oga-landlord': 'green',
  'who-knows-naija': 'blue',
  'danfo-rush': 'yellow',
  makiva: 'green',
  spacia: 'blue',
  dieselguard: 'orange',
  trustlink: 'turquoise',
  kinetix: 'pink',
  'construct-by-agba': 'yellow',
};

const featured = ['iyali', 'ibere', 'agba', 'danfo-rush', 'oga-landlord', 'who-knows-naija'];
const gameSlugs = ['oga-landlord', 'who-knows-naija', 'danfo-rush'];
const experimentSlugs = ['trustlink', 'dieselguard', 'makiva', 'spacia', 'kinetix', 'construct-by-agba'];

const NAV: [Route, string][] = [
  ['/work', 'Work'],
  ['/lab', 'Lab'],
  ['/ideas', 'Ideas'],
  ['/thinking', 'Thinking'],
  ['/about', 'About'],
];

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return path;
}

function getProject(slug: string) {
  return INITIAL_PROJECTS.find((project) => project.slug === slug);
}

const isLive = (status: string) => /live|active/i.test(status);

function Status({ status }: { status: string }) {
  return <span className={`badge ${isLive(status) ? 'live' : ''}`}>{status}</span>;
}

function projectHref(project: Project) {
  return project.slug === 'pu-captain' ? `/work/${project.slug}` : project.url;
}

/* ---------- Project presentation ---------- */

function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const tone = accentFor[project.slug] || 'turquoise';
  const internal = project.slug === 'pu-captain';
  const href = projectHref(project);

  const inner = (
    <>
      <div className={`card-cover tone-${tone} ${large ? 'cover-large' : ''}`}>
        <span className="cover-url">{project.domain || 'Prototype'}</span>
        <span className="cover-name">{project.name}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span>{project.category}</span>
          <Status status={project.status} />
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {href ? (
          <span className="card-foot">
            {internal ? 'View demo' : 'Visit project'} {internal ? <ArrowRight size={15} /> : <ArrowUpRight size={15} />}
          </span>
        ) : (
          <span className="card-foot muted">No public link yet</span>
        )}
      </div>
    </>
  );

  if (!href) return <article className="card">{inner}</article>;
  if (internal) return <Link className="card" to={href}>{inner}</Link>;
  return <a className="card" href={href} target="_blank" rel="noreferrer">{inner}</a>;
}

function ProjectRow({ project }: { project: Project }) {
  const href = projectHref(project);
  const internal = project.slug === 'pu-captain';
  const inner = (
    <>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <span className="row-cat">{project.category}</span>
      {href ? <ArrowUpRight size={18} /> : <span />}
    </>
  );
  if (!href) return <div className="row">{inner}</div>;
  if (internal) return <Link className="row" to={href}>{inner}</Link>;
  return <a className="row" href={href} target="_blank" rel="noreferrer">{inner}</a>;
}

/* ---------- Shell ---------- */

function SiteHeader({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" to="/" aria-label="Tomori Olakunle — home">
          <span className="wordmark-mark" aria-hidden="true">T</span>
          Tomori Olakunle
        </Link>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
          {NAV.map(([href, label]) => (
            <Link key={href} to={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
          ))}
          <a className="btn btn-primary btn-sm" href={WHATSAPP} target="_blank" rel="noreferrer" style={{ marginLeft: 10 }}>
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}

function ContactBand() {
  return (
    <section className="contact" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <div>
          <span className="eyebrow" style={{ color: '#6fd0bf' }}>Contact</span>
          <h2 id="contact-title" style={{ marginTop: 18 }}>Have something <em>worth building?</em></h2>
          <p>Tell me what you are trying to make, and we can take it from there.</p>
          <div className="contact-actions">
            <a className="btn btn-light" href={`mailto:${EMAIL}`}><Mail size={17} /> Email me</a>
            <a className="btn btn-outline-light" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
          </div>
        </div>
        <div className="channels">
          <a className="channel" href={`mailto:${EMAIL}`}><div><small>Email</small><span>{EMAIL}</span></div><ArrowUpRight size={18} /></a>
          <a className="channel" href={GITHUB} target="_blank" rel="noreferrer"><div><small>GitHub</small><span>nekt-konnekt</span></div><ArrowUpRight size={18} /></a>
          <a className="channel" href={X_URL} target="_blank" rel="noreferrer"><div><small>X</small><span>@tomori_olakunle</span></div><ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Tomori Olakunle · Lagos, Nigeria</span>
        <nav className="footer-links" aria-label="Footer">
          {NAV.map(([href, label]) => <Link key={href} to={href}>{label}</Link>)}
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
        </nav>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
      <ArrowUp size={18} />
    </button>
  );
}

/* ---------- Pages ---------- */

function PageHead({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede: string; children?: React.ReactNode }) {
  return (
    <header className="container page-head">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{lede}</p>
      {children}
    </header>
  );
}

function Portrait() {
  return (
    <figure className="portrait">
      <img
        src="/tomori.jpg"
        alt="Portrait of Tomori Olakunle"
        loading="eager"
        referrerPolicy="no-referrer"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.src.includes('googleusercontent.com') && !target.src.endsWith('/tomori-portrait.svg')) {
            target.src = 'https://lh3.googleusercontent.com/d/1zrkP8o_u0cF3lFJ9UvSvCF3EIrVwP6JP';
          } else if (!target.src.endsWith('/tomori-portrait.svg')) {
            target.src = '/tomori-portrait.svg';
          }
        }}
      />
      <figcaption><span>Tomori Olakunle</span><span>Lagos, Nigeria</span></figcaption>
    </figure>
  );
}

function HomeView() {
  const featuredProjects = featured.map(getProject).filter(Boolean) as Project[];
  const more = useMemo(
    () => INITIAL_PROJECTS.filter((p) => !featured.includes(p.slug) && p.category !== 'Experiment').slice(0, 8),
    [],
  );
  const count = (category: Project['category']) => INITIAL_PROJECTS.filter((p) => p.category === category).length;

  return (
    <div className="page">
      <SEOHead
        title="Tomori — Digital Products, Games & AI | Lagos, Nigeria"
        description="Tomori Olakunle builds digital products, arcade games, and software experiments with AI from Lagos, Nigeria. Explore live projects, games, and prototypes."
        path="/"
        type="website"
      />

      <section className="container hero">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">Independent product builder · Lagos</span>
            <h1>Designing and building <em>digital products,</em> games and AI&#8209;assisted tools.</h1>
            <p className="hero-lede">
              My work spans product design, operations and business systems, and software. Today I build web and mobile
              products and games, using AI-assisted development to move from idea to live product quickly.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/work">View selected work <ArrowRight size={17} /></Link>
              <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noreferrer">Get in touch</a>
            </div>
          </div>
          <Portrait />
        </div>
      </section>

      <div className="stats">
        <div className="container stats-grid">
          <div className="stat"><strong>{count('Product')}</strong><span>Products built</span></div>
          <div className="stat"><strong>{count('Game')}</strong><span>Games</span></div>
          <div className="stat"><strong>{count('Experiment')}</strong><span>Experiments</span></div>
          <div className="stat"><strong>Lagos</strong><span>Based in Nigeria</span></div>
        </div>
      </div>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>Products and games I have shipped</h2>
          </div>
          <Link className="text-link" to="/work">All projects <ArrowRight size={14} /></Link>
        </div>
        <div className="grid-3">
          {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">What I do</span>
            <h2>From the first question to a live product</h2>
          </div>
        </div>
        <div className="cap-grid">
          {[
            ['01', 'Product thinking', 'Defining what to build and why: the job to be done, how often it occurs, who pays and where the value leaks.'],
            ['02', 'Web & mobile products', 'Designing and building complete products in React, TypeScript and Python, from first prototype to live.'],
            ['03', 'AI-assisted development', 'Using Claude, Cursor and Google AI Studio to shorten the distance between an idea and something people can use.'],
            ['04', 'Games', 'Web-first games with local mechanics, humour and culture, such as Danfo Rush and OgaLandlord.'],
          ].map(([num, title, copy]) => (
            <div className="cap" key={num}>
              <span className="cap-num">{num}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">More projects</span>
            <h2>The wider catalogue</h2>
          </div>
          <Link className="text-link" to="/work">View all {INITIAL_PROJECTS.length} <ArrowRight size={14} /></Link>
        </div>
        <div className="rows">
          {more.map((project) => <ProjectRow key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="container section">
        <div className="quote-panel">
          <blockquote>I look at products as systems, not just interfaces.</blockquote>
          <div>
            <p>What job it solves, how often people need it, who pays, and what happens between uses. Read the case files behind that thinking.</p>
            <Link className="btn btn-ghost" to="/thinking">Product thinking <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function WorkView() {
  type Filter = 'All' | Project['category'];
  const [filter, setFilter] = useState<Filter>('All');
  const filters: Filter[] = ['All', 'Product', 'Game', 'Experiment'];
  const countOf = (f: Filter) => (f === 'All' ? INITIAL_PROJECTS.length : INITIAL_PROJECTS.filter((p) => p.category === f).length);
  const filtered = INITIAL_PROJECTS.filter((p) => filter === 'All' || p.category === filter);

  return (
    <div className="page">
      <SEOHead
        title="Work & Shipped Projects | Tomori — Digital Products, Games & AI"
        description="Archive and catalogue of software, digital products, and games built by Tomori Olakunle in Lagos, Nigeria."
        path="/work"
        type="website"
        schema={{
          '@type': 'CollectionPage',
          name: 'Work & Projects by Tomori',
          description: 'Archive of digital products, applications, and games.',
          url: 'https://tomori.build/work',
        }}
      />
      <PageHead eyebrow="Work" title="Selected projects" lede="Products, games and experiments I have built, shipped and tested.">
        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((item) => (
            <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)}>
              {item}<span>{countOf(item)}</span>
            </button>
          ))}
        </div>
      </PageHead>
      <section className="container">
        <div className="grid-3">{filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>
    </div>
  );
}

function LabView() {
  const games = gameSlugs.map(getProject).filter(Boolean) as Project[];
  const experiments = experimentSlugs.map(getProject).filter(Boolean) as Project[];
  return (
    <div className="page">
      <SEOHead
        title="Lab & Game Playground | Tomori — Digital Products, Games & AI"
        description="Experiments in AI-assisted development, Nigerian games, and interactive software prototypes built by Tomori."
        path="/lab"
        type="website"
        schema={{
          '@type': 'CollectionPage',
          name: 'Lab & Game Playground',
          description: 'Games and AI-assisted development experiments by Tomori Olakunle.',
          url: 'https://tomori.build/lab',
        }}
      />
      <PageHead eyebrow="Lab" title="Games and experiments" lede="Experiments in AI-assisted development, games and ideas that are still finding their shape." />
      <section className="container">
        <div className="block-title" style={{ marginTop: 0 }}>Games</div>
        <div className="grid-3">{games.map((game) => <ProjectCard key={game.slug} project={game} />)}</div>
      </section>
      <section className="container block" style={{ paddingTop: 64 }}>
        <div className="block-title">Experiments</div>
        <div className="grid-3">{experiments.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>
    </div>
  );
}

function IdeasView() {
  const ideas: [string, string, string][] = [
    ['TrustLink', 'Payment verification widget for social-commerce vendors.', 'Testing'],
    ['Reddit intelligence', 'Turn recurring Reddit conversations into market intelligence.', 'Exploring'],
    ['More Nigerian games', 'Small games with local mechanics, humour and culture.', 'Building'],
  ];
  return (
    <div className="page">
      <SEOHead
        title="Ideas & Public Notebook | Tomori — Digital Products, Games & AI"
        description="Public notebook of upcoming software concepts, product ideas, and game mechanics being explored by Tomori."
        path="/ideas"
        type="website"
        schema={{
          '@type': 'CollectionPage',
          name: 'Ideas & Public Notebook',
          description: 'Ideas and concepts in development by Tomori Olakunle.',
          url: 'https://tomori.build/ideas',
        }}
      />
      <PageHead eyebrow="Ideas" title="Concepts in progress" lede="Early-stage ideas and explorations. Some will ship; others will shape what does." />
      <section className="container">
        <div style={{ borderTop: '1px solid var(--line)' }}>
          {ideas.map(([title, copy, status]) => (
            <article className="idea" key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <span className={`badge ${status === 'Building' || status === 'Testing' ? 'live' : ''}`}>{status}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function AboutView() {
  const stack = [
    { name: 'Claude', note: 'Code + AI' },
    { name: 'ChatGPT', note: '+ Codex' },
    { name: 'Google AI Studio', note: 'AI builds' },
    { name: 'Cursor', note: 'AI editor' },
    { name: 'VS Code', note: 'Editor' },
    { name: 'Photoshop', note: 'Visuals' },
    { name: 'Python', note: 'Code' },
    { name: 'JavaScript', note: 'Web' },
    { name: 'HTML5', note: 'Web' },
    { name: 'GitHub', note: 'Version control' },
  ];
  return (
    <div className="page">
      <SEOHead
        title="About Tomori | Independent Digital Product Builder & Game Developer"
        description="Meet Tomori Olakunle, an independent builder from Lagos exploring AI, web development, and games. Discover his background, stack, and story."
        path="/about"
        type="profile"
        schema={{
          '@type': 'ProfilePage',
          name: 'About Tomori Olakunle',
          url: 'https://tomori.build/about',
          mainEntity: {
            '@type': 'Person',
            name: 'Tomori Olakunle',
            jobTitle: 'Digital Product Builder & Game Developer',
            image: 'https://lh3.googleusercontent.com/d/1zrkP8o_u0cF3lFJ9UvSvCF3EIrVwP6JP',
            url: 'https://tomori.build',
            sameAs: [X_URL, GITHUB, `mailto:${EMAIL}`],
          },
        }}
      />
      <PageHead eyebrow="About" title="Tomori Olakunle" lede="Independent product builder based in Lagos, Nigeria." />
      <section className="container">
        <div className="about-grid">
          <Portrait />
          <div className="about-copy">
            <h2>I build things to find out whether they work.</h2>
            <p>I'm Tomori, an independent builder from Lagos. My work has moved through product design, operations, business systems and software. The current focus is AI-assisted web and mobile products and games.</p>
            <p>I still build tailored systems when the problem is worth solving, but business solutions are no longer the centre of the story.</p>
            <div className="route" aria-label="Career route">
              {['Product', 'Operations', 'Software', 'AI', 'Games'].map((step, i, all) => (
                <React.Fragment key={step}>
                  <span>{step}</span>
                  {i < all.length - 1 && <i aria-hidden="true">→</i>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Tools</span>
            <h2>The stack behind the work</h2>
            <p>I use whatever gets a product from idea to shipped.</p>
          </div>
        </div>
        <div className="stack-grid">
          {stack.map((tool) => (
            <div className="stack-card" key={tool.name}>
              <StackIcon name={tool.name} />
              <div><strong>{tool.name}</strong><span>{tool.note}</span></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectDetailView({ project }: { project: Project }) {
  const tone = accentFor[project.slug] || 'turquoise';
  const schema = {
    '@type': project.category === 'Game' ? 'VideoGame' : 'SoftwareApplication',
    name: project.name,
    description: project.description,
    applicationCategory: project.category === 'Game' ? 'GameApplication' : 'BusinessApplication',
    operatingSystem: 'All',
    author: { '@type': 'Person', name: 'Tomori Olakunle', url: 'https://tomori.build' },
    url: project.url || `https://tomori.build/work/${project.slug}`,
  };

  return (
    <div className="page">
      <SEOHead
        title={`${project.name} — ${project.category} | Tomori`}
        description={`${project.description} Built by Tomori Olakunle in Lagos, Nigeria.`}
        path={`/work/${project.slug}`}
        type="article"
        schema={schema}
      />
      <div className="container">
        <Link className="back" to="/work"><ArrowRight size={15} style={{ transform: 'rotate(180deg)' }} /> All work</Link>
        <span className="eyebrow" style={{ display: 'flex' }}>{project.category}</span>
        <h1 className="detail-title" style={{ marginTop: 16 }}>{project.name}</h1>
        <p className="detail-lede">{project.description}</p>
        <div className="detail-meta">
          <Status status={project.status} />
          <span>{project.domain || 'No public URL'}</span>
          {project.url && (
            <a className="btn btn-primary btn-sm" href={project.url} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={15} /></a>
          )}
        </div>
        <div className={`card-cover cover-large tone-${tone}`} style={{ borderRadius: 14 }}>
          <span className="cover-url">{project.domain || 'Prototype'}</span>
          <span className="cover-name">{project.name}</span>
        </div>
        <div className="detail-sections">
          <div><h2>Overview</h2><p>{project.description}</p></div>
          <div>
            <h2>Status</h2>
            <p>{project.status}. {project.url ? 'A public version is linked above.' : 'There is no public version yet.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const path = usePath();
  const project = path.startsWith('/work/') ? getProject(path.split('/')[2]) : undefined;
  const route = (NAV.map(([href]) => href) as string[]).includes(path) ? (path as Route) : '/';
  const isDemo = project?.slug === 'pu-captain';

  return (
    <>
      <SiteHeader path={project ? '/work' : route} />
      <main>
        {project ? (
          isDemo ? <PUCaptainDemo /> : <ProjectDetailView project={project} />
        ) : route === '/' ? (
          <HomeView />
        ) : route === '/work' ? (
          <WorkView />
        ) : route === '/lab' ? (
          <LabView />
        ) : route === '/ideas' ? (
          <IdeasView />
        ) : route === '/thinking' ? (
          <ThinkingView />
        ) : (
          <AboutView />
        )}
      </main>
      {!isDemo && <ContactBand />}
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
