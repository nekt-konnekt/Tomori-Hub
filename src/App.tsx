import React from 'react';
import { ArrowUpRight, Github, Mail, MessageCircle, MoveUpRight } from 'lucide-react';
import { SEOHead } from './components/SEOHead';

const whatsapp = 'https://wa.me/2349024545849';

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Tomori home">T<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#perspective">PERSPECTIVE</a>
        <a href="#capabilities">CAPABILITIES</a>
        <a href="#approach">APPROACH</a>
        <a href="#about">ABOUT</a>
      </nav>
      <a className="header-contact" href="#contact">LET'S TALK <ArrowUpRight size={15} /></a>
    </header>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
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
