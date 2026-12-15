import React from 'react';
import { MOC_MAY_ASSETS, PHILOSOPHY_PARAGRAPHS } from '@/data/mocMayContent';
import { MocMaySeal } from '@/components/BotanicalMotifs';

export function PhilosophySection() {
  return (
    <section className="philosophy-section" id="triet-ly">
      <div className="container philosophy-grid">
        {/* Left: Domed Arch Artwork Window + Floating Kitchen Quote */}
        <div className="philosophy-visual">
          <div className="philosophy-arch-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MOC_MAY_ASSETS.philosophyImage}
              alt="Triết lý ẩm thực chay Mộc Mây"
              loading="lazy"
            />
          </div>

          <blockquote className="philosophy-pullquote">
            <p>“Chậm một chút, ăn một bữa thật ngon, và để lòng mình nhẹ lại.”</p>
            <cite>— Tâm tình từ gian bếp Mộc Mây</cite>
          </blockquote>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="philosophy-content">
          <div className="intro-eyebrow-row">
            <MocMaySeal label="TÂM" />
            <span className="section-eyebrow">Câu chuyện Mộc Mây</span>
          </div>

          <h2 className="philosophy-title">
            <span className="nowrap">Chút bình yên</span>{' '}
            <span className="nowrap">từ gian bếp nhà</span>
          </h2>

          {PHILOSOPHY_PARAGRAPHS.map((paragraph, idx) => (
            <p key={idx} className="philosophy-text">
              {paragraph}
            </p>
          ))}

          <div className="philosophy-signature">
            <a href="#thuc-don" className="philosophy-link">
              <span>Thưởng thức thực đơn thanh lành</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
