'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { VENUE_SLIDES } from '@/data/mocMayContent';
import { useShop } from '@/components/ShopContext';

export function VenueCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const tabsListRef = useRef<HTMLDivElement | null>(null);
  const { openBooking } = useShop();

  const total = VENUE_SLIDES.length;

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = window.setInterval(goNext, 5200);
    return () => window.clearInterval(id);
  }, [paused, total, goNext, current]);

  // Keep active horizontal pill visible on mobile without scrolling the page vertically
  useEffect(() => {
    const container = tabsListRef.current;
    if (!container) return;
    const activeTab = container.querySelector<HTMLElement>('.venue-room-tab.is-active');
    if (!activeTab) return;
    if (container.scrollWidth > container.clientWidth) {
      const targetLeft =
        activeTab.offsetLeft - container.clientWidth / 2 + activeTab.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [current]);

  const activeSlide = VENUE_SLIDES[current] ?? VENUE_SLIDES[0];

  return (
    <section className="venue-section" id="khong-gian" aria-label="Không gian Mộc Mây Chay">
      <div className="container">
        <div
          className="venue-showcase"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Area 1: Intro Heading */}
          <div className="venue-intro">
            <span className="venue-eyebrow">Không gian Mộc Mây</span>
            <h2 className="venue-heading">
              <span className="nowrap">Một khoảng lặng dịu dàng</span>{' '}
              <span className="nowrap">giữa lòng phố thị</span>
            </h2>
            <p className="venue-lead">
              Gỗ mộc ấm áp, ánh sáng tự nhiên và mùi hương trà thoang thoảng — nơi phù hợp cho cả
              bữa cơm gia đình lẫn những buổi hẹn cần sự tĩnh tại.
            </p>
          </div>

          {/* Area 2: Visual Stage (Placed immediately below title on mobile!) */}
          <div
            className="venue-stage"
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

            <span className="venue-counter-pill" aria-hidden="true">
              0{current + 1} / 0{total}
            </span>

            <div className="venue-stage-nav">
              <button type="button" onClick={goPrev} aria-label="Góc không gian trước">
                ←
              </button>
              <button type="button" onClick={goNext} aria-label="Góc không gian tiếp theo">
                →
              </button>
            </div>
          </div>

          {/* Area 3: Uniform-height Room Selector + Fixed-height Caption + Booking CTA */}
          <div className="venue-controls">
            <div
              className="venue-room-list"
              ref={tabsListRef}
              role="tablist"
              aria-label="Chọn góc không gian"
            >
              {VENUE_SLIDES.map((venue, index) => {
                const isSelected = index === current;
                return (
                  <button
                    key={venue.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`venue-room-tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setCurrent(index)}
                  >
                    <span className="venue-room-num">0{index + 1}</span>
                    <strong className="venue-room-title">{venue.name}</strong>
                  </button>
                );
              })}
            </div>

            <p className="venue-active-caption">{activeSlide.caption}</p>

            <div className="venue-actions">
              <button
                type="button"
                className="venue-book-btn"
                onClick={() => openBooking(`Đặt chỗ khu vực: ${activeSlide.name}`)}
              >
                <span>Đặt góc bàn này</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
