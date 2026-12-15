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
    const firstCard = track.querySelector<HTMLElement>('.postcard-item');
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
    const id = window.setInterval(() => step(1), 6800);
    return () => window.clearInterval(id);
  }, [paused, step, currentIndex]);

  return (
    <section className="stories-section" id="tan-man" aria-label="Đôi dòng tản mạn Mộc Mây">
      <div className="container">
        <div className="stories-top-bar">
          <div className="stories-heading">
            <span className="section-eyebrow">Bưu thiếp từ gian bếp</span>
            <h2>
              <span className="nowrap">Đôi dòng tản mạn</span>{' '}
              <span className="nowrap">cho những cuộc hẹn thân thương</span>
            </h2>
          </div>

          <div className="stories-nav-pills">
            <button
              type="button"
              className="story-nav-btn"
              onClick={() => step(-1)}
              aria-label="Lá thư trước"
            >
              ←
            </button>
            <button
              type="button"
              className="story-nav-btn"
              onClick={() => step(1)}
              aria-label="Lá thư tiếp theo"
            >
              →
            </button>
          </div>
        </div>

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
            {STORIES.map((item, idx) => (
              <article key={item.id} className="postcard-item">
                <div className="postcard-inner">
                  <div className="postcard-meta">
                    <span className="postcard-stamp">MỘC MÂY · 0{idx + 1}</span>
                    <span className="postcard-ornament" aria-hidden="true">
                      ❦
                    </span>
                  </div>

                  <h3 className="postcard-title">{item.title.replace(/^\d+\s*·\s*/, '')}</h3>

                  <div className="postcard-body">
                    {item.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  <footer className="postcard-footer">
                    <span className="postcard-author">{item.author}</span>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
