import React from 'react';
import { SEOHead } from './SEOHead';

const cases = [
  {
    label: 'Client audit',
    title: 'RESQ',
    question: 'What happens when there is nothing to report?',
    finding: 'The WhatsApp journey is naturally episodic. The idle period becomes a retention problem.',
    opportunity: 'Use existing Broadcast infrastructure as a local intelligence loop: area watch, relevant alerts, case updates and neighbourhood digests.',
  },
  {
    label: 'Product',
    title: 'Iyali',
    question: 'Will families pay for a family archive every month?',
    finding: 'The emotional value is durable, but the usage frequency does not naturally support a conventional monthly SaaS habit.',
    opportunity: 'Shift the value model toward yearly access and permanent heritage ownership rather than forcing recurring productivity economics.',
  },
  {
    label: 'Product',
    title: 'Ibere',
    question: 'Is onboarding software used often enough to sustain the model?',
    finding: 'Employee onboarding has high value but naturally low frequency for many SMBs.',
    opportunity: 'Design the free-to-paid boundary around completed onboarding volume, then build adjacent recurring workflows around the employee lifecycle.',
  },
  {
    label: 'Concept',
    title: 'TrustLink',
    question: 'What is the real problem at the moment of payment?',
    finding: 'The surface problem looks like vendor verification. The deeper problem is transaction trust when a buyer is deciding whether to send money.',
    opportunity: 'Make verification portable across Instagram, WhatsApp, X and Jiji, so trust travels with the seller rather than living inside another marketplace.',
  },
];

const questions = [
  ['01', 'Job', 'What is the user actually hiring this product to do?'],
  ['02', 'Frequency', 'How often does that job naturally occur?'],
  ['03', 'Idle time', 'What keeps the product useful when the core job is not happening?'],
  ['04', 'Money', 'Who receives the value, who pays, and are they the same person?'],
  ['05', 'Distribution', 'Where does demand already exist, and how does the product reach it?'],
  ['06', 'Moat', 'What gets harder to replicate as usage and data accumulate?'],
];

export function ThinkingView() {
  return (
    <div className="page">
      <SEOHead
        title="Product Thinking & Forensics | Tomori"
        description="Product thinking, product forensics and strategic audits by Tomori Olakunle. Looking beyond interfaces at behaviour, retention, monetization, distribution and product-market fit."
        path="/thinking"
        type="website"
      />

      <header className="container page-head">
        <span className="eyebrow">Product forensics</span>
        <h1>Thinking beyond the screen.</h1>
        <p>
          I look at products as systems: what job they solve, how often people need them, what happens between uses,
          who pays, where value leaks, and what the product could become.
        </p>
      </header>

      <section className="container">
        <div className="block-title">The questions I keep asking</div>
        <div className="forensic-grid">
          {questions.map(([number, title, copy]) => (
            <article className="forensic" key={number}>
              <span className="cap-num">{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container block" style={{ paddingTop: 72 }}>
        <div className="block-title">Selected case files</div>
        <div className="case-grid">
          {cases.map((item, index) => (
            <article className="case" key={item.title}>
              <div className="case-top">
                <span>{item.label}</span>
                <span>Case {String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{item.title}</h3>
              <blockquote>{item.question}</blockquote>
              <div className="case-row">
                <strong>Finding</strong>
                <p>{item.finding}</p>
              </div>
              <div className="case-row">
                <strong>Opportunity</strong>
                <p>{item.opportunity}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container block" style={{ paddingTop: 72 }}>
        <div className="quote-panel">
          <blockquote>Not just what to build, but why it should exist.</blockquote>
          <p style={{ marginBottom: 0 }}>
            Good product work is not only interface craft. It is noticing the uncomfortable questions early enough to
            change the product before the market answers them for you.
          </p>
        </div>
      </section>
    </div>
  );
}
