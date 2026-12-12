'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { VENUE_SLIDES } from '@/data/mocMayContent';

export function VenueCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const total = VENUE_SLIDES.length;

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = window.setInterval(goNext, 4800);
    return () => window.clearInterval(id);
  }, [paused, total, goNext, current]);

  return (
    <section className="venue-section" id="khong-gian" aria-label="Không gian Mộc Mây Chay">
      <div className="container">
        <div
          className="venue-carousel"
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
          <div className="venue-slides">
            {VENUE_SLIDES.map((venue, index) => (
              <div
                key={venue.id}
                className={`venue-slide ${index === current ? 'is-active' : ''}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={venue.image} alt={venue.alt} loading="lazy" />
              </div>
            ))}
          </div>

          <div className="venue-gradient" aria-hidden="true" />

          <div className="venue-overlay-left">
            <h2 className="venue-heading">
              Một khoảng lặng
              <br />
              giữa phố thị...
            </h2>
            <a href="#thuc-don" className="venue-cta">
              <span>Khám phá thực đơn &amp; đặt món</span>
              <svg viewBox="0 0 8 14" fill="none" aria-hidden="true">
                <path
                  d="M1.5 1.5L6.5 7L1.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className="venue-overlay-right">
            <p className="venue-name">{VENUE_SLIDES[current]?.name}</p>
            <div className="venue-dots" role="tablist" aria-label="Chọn góc không gian">
              {VENUE_SLIDES.map((venue, index) => (
                <button
                  key={venue.id}
                  type="button"
                  className={`venue-dot ${index === current ? 'is-active' : ''}`}
                  onClick={() => setCurrent(index)}
                  aria-label={venue.name}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
