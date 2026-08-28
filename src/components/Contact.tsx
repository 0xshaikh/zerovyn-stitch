"use client";

import { useState, type FormEvent } from "react";
import Reveal from "@/components/Reveal";

function LogoMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="zg-f" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#16B84F" />
          <stop offset="100%" stopColor="#009A49" />
        </linearGradient>
        <clipPath id="zl-f">
          <rect x="0" y="0" width="47" height="100" />
        </clipPath>
        <clipPath id="zr-f">
          <rect x="53" y="0" width="47" height="100" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="35" fill="none" stroke="url(#zg-f)" strokeWidth="14" clipPath="url(#zl-f)" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="url(#zg-f)" strokeWidth="14" clipPath="url(#zr-f)" />
    </svg>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Contact</span>
          <h2>
            Open to <span className="grad-text">collaboration.</span>
          </h2>
          <p>
            Zerovyn is at the evaluation stage and actively looking for waste
            stream partners, research collaborators and technology providers.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <div className="glass contact-info">
              <h3>Turning waste into nutrients.</h3>
              <p>
                Transforming nutrients into impact. Send an enquiry — only four
                fields are required. Everything else helps us reply with
                something more useful than an acknowledgement.
              </p>
              <div className="contact-rows">
                <a className="contact-row" href="mailto:contact@zerovyn.com">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  contact@zerovyn.com
                </a>
                <div className="contact-row">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Mumbai, Maharashtra, India
                </div>
                <div className="contact-row">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  Evaluation Stage
                </div>
              </div>
              <div className="contact-values">
                <span>Data-driven</span>
                <span>Science-backed</span>
                <span>Application-focused</span>
                <span>Impact-driven</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass contact-form">
              {sent ? (
                <div className="form-success">
                  <div className="tick">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h3>Enquiry received.</h3>
                  <p>
                    Thank you for reaching out. We will respond at the email
                    you provided.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
                  <div className="form-step-label">01 — Your details</div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="f-name">Name *</label>
                      <input id="f-name" name="name" placeholder="Your full name" required />
                    </div>
                    <div className="field">
                      <label htmlFor="f-org">Organization</label>
                      <input id="f-org" name="organization" placeholder="Company or institution" />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="f-email">Email *</label>
                      <input id="f-email" name="email" type="email" placeholder="name@company.com" required />
                    </div>
                    <div className="field">
                      <label htmlFor="f-phone">Phone / WhatsApp</label>
                      <input id="f-phone" name="phone" placeholder="Country code + number" />
                    </div>
                  </div>

                  <div className="form-step-label">02 — Conversation</div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="f-type">What best describes you *</label>
                      <select id="f-type" name="type" required defaultValue="">
                        <option value="" disabled>
                          Choose one…
                        </option>
                        <option>Waste stream partner</option>
                        <option>Research collaborator</option>
                        <option>Technology provider</option>
                        <option>Investor</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="f-topic">What would you like to discuss</label>
                      <select id="f-topic" name="topic" defaultValue="">
                        <option value="">Choose one…</option>
                        <option>A waste stream opportunity</option>
                        <option>Research collaboration</option>
                        <option>Technology / equipment</option>
                        <option>General enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-step-label">03 — Your note</div>
                  <div className="field">
                    <label htmlFor="f-msg">Message *</label>
                    <textarea
                      id="f-msg"
                      name="message"
                      placeholder="Tell us about the opportunity, waste stream, research question or collaboration you have in mind."
                      required
                    />
                  </div>

                  <div className="form-foot">
                    <p className="form-privacy">
                      Your details are used only to respond to this enquiry.
                      They are not sold, shared with third parties, or added to
                      a mailing list.
                    </p>
                    <button type="submit" className="btn btn-primary">
                      Send Enquiry <span className="arr">→</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="flogo">
              <span className="mark">
                <LogoMark />
              </span>
              <b>ZEROVYN</b>
            </div>
            <p>
              Turning waste into nutrients. Transforming nutrients into impact.
              Independent research programme — no results published yet.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#challenge">Challenge</a></li>
              <li><a href="#streams">Streams</a></li>
              <li><a href="#approach">Approach</a></li>
              <li><a href="#roadmap">Stage</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <div className="footer-contact">
              <a href="mailto:contact@zerovyn.com">contact@zerovyn.com</a>
              <span>Mumbai, Maharashtra, India</span>
              <span className="footer-stage">
                <i />
                Evaluation Stage
              </span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Zerovyn Greentech. All rights reserved.</p>
          <p>Science · Engineering · Resource Recovery</p>
        </div>
      </div>
    </footer>
  );
}
