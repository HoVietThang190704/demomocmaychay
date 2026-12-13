import React from 'react';
import { MOC_MAY_ASSETS, MOC_MAY_CONTACT, PHILOSOPHY_PARAGRAPHS } from '@/data/mocMayContent';

export function PhilosophySection() {
  return (
    <section className="philosophy-section" id="triet-ly">
      <div className="container philosophy-grid">
        <div className="philosophy-artwork-col">
          <div className="philosophy-arch-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MOC_MAY_ASSETS.philosophyImage}
              alt="Triết lý ẩm thực chay Mộc Mây"
              loading="lazy"
            />
          </div>
          <div className="philosophy-quote-plaque">
            <span>“Một bữa ăn lành là một lần vỗ về thân tâm.”</span>
          </div>
        </div>

        <div className="philosophy-content">
          <span className="section-eyebrow">Câu chuyện Mộc Mây</span>
          <h2 className="philosophy-title">Chút bình yên từ gian bếp nhà</h2>
          {PHILOSOPHY_PARAGRAPHS.map((paragraph, idx) => (
            <p key={idx} className="philosophy-text">
              {paragraph}
            </p>
          ))}

          <div className="philosophy-signature-row">
            <div className="philosophy-address-note">
              <strong>Bếp Chay Mộc Mây · Tân An</strong>
              <span>{MOC_MAY_CONTACT.address}</span>
            </div>
            <a href="#thuc-don" className="philosophy-link">
              <span>Chọn món thanh lành</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
