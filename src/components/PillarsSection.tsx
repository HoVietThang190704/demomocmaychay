import React from 'react';
import { INGREDIENT_PILLARS } from '@/data/mocMayContent';

export function PillarsSection() {
  return (
    <section className="pillars-section" id="nguyen-lieu">
      <div className="container">
        <div className="pillars-grid">
          {INGREDIENT_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <div className="pillar-image-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pillar.image} alt={pillar.alt} loading="lazy" />
              </div>
              <span className="pillar-subtitle">{pillar.subtitle}</span>
              <h2 className="pillar-title">{pillar.title}</h2>
              <p className="pillar-text">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
