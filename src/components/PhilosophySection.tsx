import React from 'react';
import { MOC_MAY_ASSETS, PHILOSOPHY_PARAGRAPHS } from '@/data/mocMayContent';

export function PhilosophySection() {
  return (
    <section className="philosophy-section" id="triet-ly">
      <div className="container philosophy-grid">
        <div className="philosophy-content">
          <span className="section-eyebrow">Câu chuyện Mộc Mây</span>
          <h2 className="philosophy-title">Chút bình yên từ gian bếp nhà</h2>
          {PHILOSOPHY_PARAGRAPHS.map((paragraph, idx) => (
            <p key={idx} className="philosophy-text">
              {paragraph}
            </p>
          ))}

          <a href="#thuc-don" className="philosophy-link">
            <span>Khám phá thực đơn thanh lành</span>
            <svg viewBox="0 0 8 14" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5L6.5 7L1.5 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div className="philosophy-artwork">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MOC_MAY_ASSETS.philosophyImage}
            alt="Triết lý ẩm thực chay Mộc Mây"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
