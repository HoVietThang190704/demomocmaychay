'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { STORIES } from '@/data/mocMayContent';

export function StoriesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offsetPx, setOffsetPx] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const getCardsPerView = useCallback(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }, []);

  const getMaxIndex = useCallback(() => {
    return Math.max(0, STORIES.length - getCardsPerView());
  }, [getCardsPerView]);

  const computeOffset = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>('.story-card');
    if (!firstCard) return;
    const computedStyle = window.getComputedStyle(track);
    const gap = parseFloat(computedStyle.columnGap || computedStyle.gap || '0') || 0;
    const cardWidth = firstCard.getBoundingClientRect().width;
    setOffsetPx(index * (cardWidth + gap));
  }, []);

  const step = useCallback(
    (delta: number) => {
      setCurrentIndex((prev) => {
        const maxIndex = getMaxIndex();
        let next = prev + delta;
        if (next > maxIndex) next = 0;
        if (next < 0) next = maxIndex;
        return next;
      });
    },
    [getMaxIndex]
  );

  useEffect(() => {
    computeOffset(currentIndex);
  }, [currentIndex, computeOffset]);

  useEffect(() => {
    const onResize = () => {
      setCurrentIndex((prev) => {
        const maxIdx = getMaxIndex();
        const clamped = prev > maxIdx ? 0 : prev;
        computeOffset(clamped);
        return clamped;
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [computeOffset, getMaxIndex]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => step(1), 6500);
    return () => window.clearInterval(id);
  }, [paused, step, currentIndex]);

  return (
    <section className="stories-section" id="tan-man" aria-label="Đôi dòng tản mạn Mộc Mây">
      <div className="container">
        <div className="stories-heading">
          <span className="section-eyebrow">Đôi dòng tản mạn</span>
          <h2>Mộc Mây dành cho những cuộc hẹn thân thương</h2>
        </div>

        <div className="stories-carousel-wrap">
          <button
            type="button"
            className="story-arrow story-arrow--prev"
            onClick={() => step(-1)}
            aria-label="Bài trước"
          >
            <svg viewBox="0 0 10 16" fill="currentColor" aria-hidden="true">
              <path d="M9 1L1 8L9 15V1Z" />
            </svg>
          </button>

          <div
            className="stories-viewport"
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
                if (dx < 0) step(1);
                else step(-1);
              }
            }}
          >
            <div
              className="stories-track"
              ref={trackRef}
              style={{ transform: `translate3d(-${offsetPx}px, 0, 0)` }}
            >
              {STORIES.map((item) => (
                <article key={item.id} className="story-card">
                  <h3 className="story-card-title">{item.title}</h3>
                  <div className="story-quote">
                    {item.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  <p className="story-author">{item.author}</p>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="story-arrow story-arrow--next"
            onClick={() => step(1)}
            aria-label="Bài tiếp theo"
          >
            <svg viewBox="0 0 10 16" fill="currentColor" aria-hidden="true">
              <path d="M1 1L9 8L1 15V1Z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
