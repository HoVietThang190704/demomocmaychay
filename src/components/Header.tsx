'use client';

import React, { useEffect, useState } from 'react';
import { MOC_MAY_ASSETS, MOC_MAY_CONTACT } from '@/data/mocMayContent';
import { useShop } from '@/components/ShopContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});
  const { totalItems, openCart, openBooking } = useShop();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((window.scrollY || window.pageYOffset) > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        {/* Subtle top editorial bar */}
        <div className="header-topbar">
          <div className="container header-topbar-inner">
            <span className="topbar-tagline">
              ✦ Mộc Mây Chay · Nấu ăn như ở nhà — Mở cửa mỗi ngày 07:00 – 21:30
            </span>
            <div className="topbar-links">
              <a href={MOC_MAY_CONTACT.phoneHref}>Hotline: {MOC_MAY_CONTACT.phoneDisplay}</a>
              <span aria-hidden="true">·</span>
              <a href={MOC_MAY_CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">
                Số 96 Hùng Vương, Long An
              </a>
            </div>
          </div>
        </div>

        <div className="container header-inner">
          <a href="#top" className="brand-logo" aria-label="Mộc Mây Chay Trang chủ">
            <span className="brand-logo-circle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MOC_MAY_ASSETS.logo} alt="Logo Mộc Mây Chay" />
            </span>
            <span className="brand-logo-text">
              <span className="brand-logo-name">MỘC MÂY</span>
              <span className="brand-logo-sub">Ẩm thực chay · Bếp nhà</span>
            </span>
          </a>

          <div className="header-right">
            <nav className="main-nav" aria-label="Điều hướng chính">
              <ul className="nav-list">
                <li className="nav-item has-dropdown">
                  <a href="#ve-moc-may" className="nav-link">
                    <span>Về Mộc Mây</span>
                    <svg className="chevron-down" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                      <path
                        d="M1 1.5L6 6.5L11 1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <a href="#ve-moc-may" className="dropdown-link">
                        Lời hẹn từ bếp nhà
                      </a>
                    </li>
                    <li>
                      <a href="#triet-ly" className="dropdown-link">
                        Triết lý sống chậm
                      </a>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <a href="#nguyen-lieu" className="nav-link">
                    Nông sản Việt
                  </a>
                </li>

                <li className="nav-item has-dropdown">
                  <a href="#thuc-don" className="nav-link">
                    <span>Thực đơn</span>
                    <svg className="chevron-down" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                      <path
                        d="M1 1.5L6 6.5L11 1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  <ul className="dropdown-menu dropdown-menu--wide">
                    <li>
                      <a href="#mam-com-nha" className="dropdown-link">
                        Mâm cơm nhà gợi ý (Combo)
                      </a>
                    </li>
                    <li>
                      <a href="#thuc-don-goi-mon" className="dropdown-link">
                        Thực đơn gọi món lẻ
                      </a>
                      <ul className="dropdown-sublist">
                        <li>
                          <a href="#thuc-don-goi-mon" className="dropdown-sublink">
                            Món lẩu &amp; Món kho tộ
                          </a>
                        </li>
                        <li>
                          <a href="#thuc-don-goi-mon" className="dropdown-sublink">
                            Món xào, Canh &amp; Gỏi thanh mát
                          </a>
                        </li>
                        <li>
                          <a href="#thuc-don-goi-mon" className="dropdown-sublink">
                            Tráng miệng &amp; Trà thảo mộc
                          </a>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <a href="#khong-gian" className="nav-link">
                    Không gian
                  </a>
                </li>

                <li className="nav-item">
                  <a href="#tan-man" className="nav-link">
                    Tản mạn
                  </a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="header-book-btn"
              onClick={() => openBooking()}
            >
              Đặt bàn
            </button>

            <button
              type="button"
              className="header-cart-btn"
              onClick={openCart}
              aria-label={`Mở giỏ hàng (${totalItems} món)`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 5H6.2L8.4 15.2C8.6 16.1 9.4 16.8 10.3 16.8H17.8C18.7 16.8 19.4 16.2 19.7 15.4L21.2 9.2H7.2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10.5" cy="20" r="1.4" fill="currentColor" />
                <circle cx="17.5" cy="20" r="1.4" fill="currentColor" />
              </svg>
              <span>Giỏ hàng</span>
              <span className="cart-badge-count">{totalItems}</span>
            </button>

            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Mở menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileDrawer"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Drawer */}
      <div
        className={`drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}
        id="mobileDrawer"
        aria-label="Menu di động"
      >
        <div className="drawer-top-row">
          <div className="drawer-brand-mini">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MOC_MAY_ASSETS.logo} alt="Mộc Mây Chay" />
            <span>MỘC MÂY CHAY</span>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={closeDrawer}
            aria-label="Đóng menu"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 5L19 19M19 5L5 19"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="drawer-nav">
          <ul className="drawer-list">
            <li className="drawer-item">
              <button
                type="button"
                className={`drawer-accordion-btn ${openAccordions.about ? 'is-expanded' : ''}`}
                onClick={() => toggleAccordion('about')}
              >
                <span>Về Mộc Mây</span>
                <svg className="chevron-mini" viewBox="0 0 12 8" fill="none">
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className={`drawer-submenu ${openAccordions.about ? 'is-open' : ''}`}>
                <li>
                  <a href="#ve-moc-may" className="drawer-sublink" onClick={closeDrawer}>
                    Lời hẹn từ bếp nhà
                  </a>
                </li>
                <li>
                  <a href="#triet-ly" className="drawer-sublink" onClick={closeDrawer}>
                    Triết lý sống chậm
                  </a>
                </li>
              </ul>
            </li>

            <li className="drawer-item">
              <a href="#nguyen-lieu" className="drawer-link" onClick={closeDrawer}>
                Nông sản Việt
              </a>
            </li>

            <li className="drawer-item">
              <button
                type="button"
                className={`drawer-accordion-btn ${openAccordions.menu ? 'is-expanded' : ''}`}
                onClick={() => toggleAccordion('menu')}
              >
                <span>Thực đơn</span>
                <svg className="chevron-mini" viewBox="0 0 12 8" fill="none">
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className={`drawer-submenu ${openAccordions.menu ? 'is-open' : ''}`}>
                <li>
                  <a href="#mam-com-nha" className="drawer-sublink" onClick={closeDrawer}>
                    Mâm cơm nhà gợi ý (Combo)
                  </a>
                </li>
                <li>
                  <a href="#thuc-don-goi-mon" className="drawer-sublink" onClick={closeDrawer}>
                    Thực đơn gọi món lẻ
                  </a>
                </li>
              </ul>
            </li>

            <li className="drawer-item">
              <a href="#khong-gian" className="drawer-link" onClick={closeDrawer}>
                Không gian
              </a>
            </li>

            <li className="drawer-item">
              <a href="#tan-man" className="drawer-link" onClick={closeDrawer}>
                Tản mạn
              </a>
            </li>

            <li className="drawer-item">
              <a href="#lien-he" className="drawer-link" onClick={closeDrawer}>
                Liên hệ
              </a>
            </li>
          </ul>

          <div className="drawer-actions">
            <button
              type="button"
              className="drawer-cta-btn drawer-cta-btn--green"
              onClick={() => {
                closeDrawer();
                openBooking();
              }}
            >
              Đặt bàn tại quán
            </button>
            <button
              type="button"
              className="drawer-cta-btn drawer-cta-btn--brown"
              onClick={() => {
                closeDrawer();
                openCart();
              }}
            >
              Giỏ hàng &amp; Thanh toán ({totalItems})
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
