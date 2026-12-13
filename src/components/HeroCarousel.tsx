'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES, MOC_MAY_ASSETS } from '@/data/mocMayContent';
import { useShop } from '@/components/ShopContext';

const CHAPTER_LABELS = ['01 · Bếp nhà', '02 · Nông sản', '03 · Khoảng lặng'];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { openBooking } = useShop();

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[current] || HERO_SLIDES[0];

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = window.setInterval(goNext, 5800);
    return () => window.clearInterval(id);
  }, [paused, total, goNext, current]);

  return (
    <section
      className="hero-editorial"
      aria-label="Không gian ẩm thực chay Mộc Mây"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container hero-editorial-grid">
        {/* Left Column: Warm Paper Editorial Typography & Actions */}
        <div className="hero-editorial-copy">
          <div className="hero-ornament-badge">
            <span className="hero-ornament-dot" aria-hidden="true" />
            <span>{activeSlide.eyebrow} · TÂN AN</span>
          </div>

          <h1 className="hero-editorial-title">
            {activeSlide.lines.map((line, idx) => (
              <span
                key={idx}
                className={line.bold ? 'hero-title-line is-accent' : 'hero-title-line'}
              >
                {line.text}
              </span>
            ))}
          </h1>

          <p className="hero-editorial-lead">{activeSlide.description.join(' ')}</p>

          <div className="hero-editorial-actions">
            <a href="#thuc-don" className="hero-btn hero-btn--primary">
              <span>Đặt món giao tận nơi</span>
              <span aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              className="hero-btn hero-btn--outline"
              onClick={() => openBooking()}
            >
              <span>Đặt bàn tại quán</span>
            </button>
          </div>

          {/* Slide Chapters Switcher */}
          <div className="hero-chapters" role="tablist" aria-label="Chủ đề Mộc Mây">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === current}
                className={`hero-chapter-tab ${idx === current ? 'is-active' : ''}`}
                onClick={() => setCurrent(idx)}
              >
                <span>{CHAPTER_LABELS[idx] || `0${idx + 1}`}</span>
              </button>
            ))}
          </div>

          {/* 3 Micro-Trust Promises */}
          <div className="hero-trust-row">
            <div className="hero-trust-item">
              <strong>100% Thực vật</strong>
              <span>Không chất bảo quản</span>
            </div>
            <div className="hero-trust-sep" aria-hidden="true" />
            <div className="hero-trust-item">
              <strong>Nấu mới mỗi ngày</strong>
              <span>Gạo, nấm &amp; sen Việt</span>
            </div>
            <div className="hero-trust-sep" aria-hidden="true" />
            <div className="hero-trust-item">
              <strong>Đặt món tiện lợi</strong>
              <span>VietQR · MoMo · COD</span>
            </div>
          </div>
        </div>

        {/* Right Column: Signature Wood-Trimmed Arch-Frame Photo Showcase */}
        <div
          className="hero-arch-stage"
          onTouchStart={(e) => {
            if (!e.touches[0]) return;
            touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            if (!e.changedTouches[0]) return;
            const dx = e.changedTouches[0].clientX - touchStart.current.x;
            const dy = e.changedTouches[0].clientY - touchStart.current.y;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
              if (dx < 0) goNext();
              else goPrev();
            }
          }}
        >
          <div className="hero-arch-outer">
            <div className="hero-arch-frame">
              {HERO_SLIDES.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`hero-arch-slide ${index === current ? 'is-active' : ''}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={slide.desktopImage} alt={slide.alt} />
                </div>
              ))}

              <div className="hero-arch-controls">
                <button
                  type="button"
                  className="hero-arch-arrow"
                  onClick={goPrev}
                  aria-label="Ảnh trước"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="hero-arch-arrow"
                  onClick={goNext}
                  aria-label="Ảnh tiếp theo"
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          {/* Floating Wood Emblem Seal & Caption Card */}
          <div className="hero-floating-seal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MOC_MAY_ASSETS.logo} alt="Mộc Mây" className="hero-seal-logo" />
            <div className="hero-seal-text">
              <strong>Bếp Chay Mộc Mây</strong>
              <span>“Chậm một chút, để lòng nhẹ lại”</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
