'use client';

import { track } from '../lib/analytics';

// Client Component because of the onClick analytics handlers (see ContactForm).
export default function CtaLinks() {
  return (
    <div className="cta">
      <a className="button" href="/contact" onClick={() => track('cta_click', { cta: 'intro_call' })}>Book intro call</a>
      <a className="button secondary" href="/services" onClick={() => track('cta_click', { cta: 'hire_pilot' })}>Hire for a pilot</a>
    </div>
  );
}
