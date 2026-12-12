import React from 'react';
import { ArrowUpRight, Github, Mail, MessageCircle, MoveUpRight } from 'lucide-react';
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

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Tomori home">T<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#perspective">PERSPECTIVE</a>
        <a href="#capabilities">CAPABILITIES</a>
        <a href="#work">WORK</a>
        <a href="#about">ABOUT</a>
      </nav>
      <a className="header-contact" href="#contact">LET'S TALK <ArrowUpRight size={15} /></a>
    </header>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  return (
    <article className="project-card">
      <div className={`project-visual tone-${project.tone}`}>
        {project.image ? <img src={project.image} alt={project.imageAlt || project.name} loading="lazy" /> : <div className="project-mark"><span>{project.category}</span><strong>{project.mark}</strong><small>{project.name}</small></div>}
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-card-body">
        <div className="project-meta"><span>{project.category}</span><span>{project.repoPublic ? 'PUBLIC REPO' : 'PRIVATE REPO'}</span></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-actions">
          {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">LIVE APP <ArrowUpRight size={14} /></a> : <span className="project-no-live">NO PUBLIC DEMO</span>}
          {project.repoPublic ? <a href={project.repoUrl} target="_blank" rel="noreferrer">GITHUB <Github size={14} /></a> : <span className="project-private-label">SOURCE PRIVATE</span>}
        </div>
      </div>
    </article>
  );
}

function App() {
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
            sameAs: ['https://github.com/nekt-konnekt', 'https://x.com/tomori_olakunle']
          }
        }}
      />
      <div id="top" />
      <SiteHeader />
      <main>
        <section className="hero wrap">
          <div className="hero-kicker"><span className="availability-dot" /> PRODUCT THINKER · DEVELOPER · LAGOS, NIGERIA</div>
          <h1>I turn messy<br /><em>problems</em> into<br />useful systems<span className="period">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I work at the intersection of product thinking, design and software development — making complex ideas clearer, and turning them into things people can actually use.</p>
            <a className="round-link" href="#perspective" aria-label="Explore this page"><MoveUpRight size={25} /></a>
          </div>
          <div className="hero-index">01 / A LITTLE ABOUT HOW I THINK</div>
        </section>

        <section className="statement" id="perspective">
          <div className="wrap statement-grid">
            <SectionLabel>THE PERSPECTIVE</SectionLabel>
            <div>
              <h2>Good products start with a better understanding of the <span>problem.</span></h2>
              <p>I’m interested in why things work the way they do: where people get stuck, what makes a process unnecessarily difficult, and what a more useful experience could look like.</p>
              <p>That curiosity shapes how I approach product decisions, interfaces, workflows and the software behind them.</p>
            </div>
          </div>
        </section>

        <section className="capabilities wrap" id="capabilities">
          <SectionLabel>WHERE I WORK</SectionLabel>
          <div className="capability-heading">
            <h2>Thinking across<br />the whole product.</h2>
            <p>Not just how something looks or how it is built, but whether it solves the right problem and makes sense in the real world.</p>
          </div>
          <div className="capability-list">
            <article><span>01</span><div><h3>Product thinking</h3><p>Problem framing, user needs, opportunity assessment, product direction and prioritisation.</p></div><b>↗</b></article>
            <article><span>02</span><div><h3>Product design</h3><p>Information architecture, user flows, interaction design and clear, practical interfaces.</p></div><b>↗</b></article>
            <article><span>03</span><div><h3>Software development</h3><p>Turning product requirements into working web applications, integrations and digital tools.</p></div><b>↗</b></article>
            <article><span>04</span><div><h3>Business systems</h3><p>Understanding operational processes and designing systems that make work easier to manage.</p></div><b>↗</b></article>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="wrap">
            <div className="work-intro">
              <SectionLabel>SELECTED WORK & EXPERIMENTS</SectionLabel>
              <div className="work-heading">
                <h2>Ideas made<br /><em>tangible.</em></h2>
                <p>A growing body of work across AI, business systems, developer tools, civic technology, field operations and play. Each project starts with a question worth exploring.</p>
              </div>
              <div className="work-count"><span>17 PROJECTS</span><span>BUILT / IN PROGRESS / EXPERIMENTS</span></div>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => <ProjectCard key={project.repo} project={project} index={index} />)}
            </div>
          </div>
        </section>

        <section className="approach" id="approach">
          <div className="wrap approach-grid">
            <SectionLabel>HOW I APPROACH THE WORK</SectionLabel>
            <div className="approach-content">
              <h2>Clarity before complexity.</h2>
              <div className="approach-steps">
                <article><span>01</span><div><h3>Understand the context</h3><p>Look at the people, constraints, incentives and existing process before proposing a solution.</p></div></article>
                <article><span>02</span><div><h3>Make the problem concrete</h3><p>Separate symptoms from causes. Define what needs to change and how we will recognise progress.</p></div></article>
                <article><span>03</span><div><h3>Design the right response</h3><p>Choose the simplest approach that can solve the real problem without creating unnecessary friction.</p></div></article>
                <article><span>04</span><div><h3>Build, test and improve</h3><p>Move from assumptions to something people can use. Learn from what happens and keep refining.</p></div></article>
              </div>
            </div>
          </div>
        </section>

        <section className="about wrap" id="about">
          <SectionLabel>A LITTLE CONTEXT</SectionLabel>
          <div className="about-grid">
            <h2>Curious by nature.<br /><em>Practical by choice.</em></h2>
            <div>
              <p>I’m Tomori Olakunle, based in Lagos, Nigeria. My experience and interests span product, operations, business systems, design and software development.</p>
              <p>I enjoy working through difficult problems, learning unfamiliar domains and building the technical depth required to bring ambitious ideas to life. I’m especially interested in products shaped by the realities of African markets and the people who use them.</p>
              <p>I value clear thinking, honest evidence, thoughtful execution and useful outcomes over noise.</p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-inner">
            <SectionLabel>HAVE A GOOD PROBLEM?</SectionLabel>
            <h2>Let's make<br /><em>something useful.</em></h2>
            <p>For product conversations, collaborations, consulting or interesting problems worth exploring.</p>
            <div className="contact-actions">
              <a className="primary-link" href="mailto:tomoriolakunle@gmail.com">SEND AN EMAIL <ArrowUpRight size={17} /></a>
              <a href={whatsapp} target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        <a className="brand footer-brand" href="#top">T<span>.</span></a>
        <p>Tomori Olakunle · Lagos, Nigeria</p>
        <div className="social-links">
          <a href="https://github.com/nekt-konnekt" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://x.com/tomori_olakunle" target="_blank" rel="noreferrer" aria-label="X"><span>𝕏</span></a>
          <a href="mailto:tomoriolakunle@gmail.com" aria-label="Email"><Mail size={18} /></a>
          <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
        </div>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}

export default App;
