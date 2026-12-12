'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '@/data/mocMayContent';

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const total = HERO_SLIDES.length;

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = window.setInterval(goNext, 5500);
    return () => window.clearInterval(id);
  }, [paused, total, goNext, current]);

  return (
    <section
      className="hero-section"
      aria-label="Banner nổi bật Mộc Mây Chay"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
      <div className="hero-slider">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <div key={slide.id} className={`hero-slide ${isActive ? 'is-active' : ''}`}>
              <picture className="hero-media">
                <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={slide.desktopImage} alt={slide.alt} className="hero-img" />
              </picture>

              <div className="hero-overlay">
                <div className="hero-content">
                  <span className="hero-eyebrow">{slide.eyebrow}</span>
                  <h2 className="hero-heading">
                    {slide.lines.map((line, idx) => (
                      <React.Fragment key={idx}>
                        {line.bold ? (
                          <strong>{line.text}</strong>
                        ) : (
                          <span className="fw-regular">{line.text}</span>
                        )}
                        {idx < slide.lines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </h2>
                  <p className="hero-desc">
                    {slide.description.map((descLine, idx) => (
                      <React.Fragment key={idx}>
                        {descLine}
                        {idx < slide.description.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                  <div className="hero-cta-row">
                    <a href={slide.ctaHref} className="hero-cta-btn">
                      <span>{slide.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          className="hero-arrow hero-arrow--prev"
          onClick={goPrev}
          aria-label="Slide trước"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 5L8 12L15 19"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          className="hero-arrow hero-arrow--next"
          onClick={goNext}
          aria-label="Slide tiếp theo"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 5L16 12L9 19"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
