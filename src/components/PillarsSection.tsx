import React from 'react';
import { INGREDIENT_PILLARS } from '@/data/mocMayContent';

export function PillarsSection() {
  return (
    <section className="pillars-section" id="nguyen-lieu">
      <div className="container">
        <header className="pillars-header">
          <span className="section-eyebrow">Từ đất lành đến bàn ăn</span>
          <h2 className="pillars-section-title">
            <span className="nowrap">Ba thức quà thuần Việt</span>{' '}
            <span className="nowrap">nuôi dưỡng vị thanh</span>
          </h2>
          <p className="pillars-section-lead">
            Mộc Mây chọn lọc nguyên liệu bản địa tươi mới mỗi sớm để giữ trọn vị ngọt nguyên bản mà
            không cần phụ gia cầu kỳ.
          </p>
        </header>

        <div className="pillars-grid">
          {INGREDIENT_PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              className={`pillar-card pillar-card--shape-${index + 1}`}
            >
              <div className="pillar-image-wrap">
                <span className="pillar-index-badge">{pillar.code}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pillar.image} alt={pillar.alt} loading="lazy" />
              </div>

              <div className="pillar-body">
                <span className="pillar-subtitle">{pillar.subtitle}</span>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-text">{pillar.description}</p>

                <a href="#thuc-don" className="pillar-dish-chip">
                  <span className="pillar-dish-label">Món gợi ý:</span>
                  <strong>{pillar.signatureDish}</strong>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
