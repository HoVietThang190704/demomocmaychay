import React from 'react';
import { MOC_MAY_ASSETS, MOC_MAY_CONTACT } from '@/data/mocMayContent';

export function Footer() {
  return (
    <footer className="site-footer" id="lien-he">
      <div className="footer-top-blend" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="footer-logo-wrap" aria-label="Mộc Mây Chay">
            <span className="footer-logo-circle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MOC_MAY_ASSETS.logo} alt="Logo Mộc Mây Chay" loading="lazy" />
            </span>
            <span className="footer-brand-name">{MOC_MAY_CONTACT.brandName}</span>
          </a>

          <p className="footer-tagline">Nấu ăn như ở nhà — Ăn lành, sống nhẹ, an nhiên</p>
          <p className="footer-attribution">
            Website: {MOC_MAY_CONTACT.website} · Email: {MOC_MAY_CONTACT.email}
          </p>

          <div className="footer-socials">
            <a
              href={MOC_MAY_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge"
              aria-label="Facebook Mộc Mây Chay"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MOC_MAY_ASSETS.socialIcons.facebook} alt="Facebook" loading="lazy" />
            </a>
            <a
              href={MOC_MAY_CONTACT.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge"
              aria-label="Zalo Mộc Mây Chay"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MOC_MAY_ASSETS.socialIcons.zalo} alt="Zalo" loading="lazy" />
            </a>
            <a
              href={MOC_MAY_CONTACT.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge"
              aria-label="TikTok Mộc Mây Chay"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MOC_MAY_ASSETS.socialIcons.tiktok} alt="TikTok" loading="lazy" />
            </a>
          </div>
        </div>

        <div className="footer-locations">
          <div className="footer-group">
            <h3 className="footer-group-title">Đặt bàn &amp; Giao món tận nơi</h3>
            <div className="footer-meta-row">
              <a href={MOC_MAY_CONTACT.phoneHref} className="footer-meta-item">
                <svg className="footer-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6.6 10.8C8.1 13.6 10.4 15.9 13.2 17.4L15.4 15.2C15.7 14.9 16.1 14.8 16.5 15C17.6 15.4 18.8 15.6 20 15.6C20.6 15.6 21 16 21 16.6V20C21 20.6 20.6 21 20 21C10.6 21 3 13.4 3 4C3 3.4 3.4 3 4 3H7.5C8.1 3 8.5 3.4 8.5 4C8.5 5.2 8.7 6.4 9.1 7.5C9.2 7.9 9.1 8.3 8.8 8.6L6.6 10.8Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Hotline / Zalo: {MOC_MAY_CONTACT.phoneDisplay}</span>
              </a>
              <a href={`mailto:${MOC_MAY_CONTACT.email}`} className="footer-meta-item">
                <svg className="footer-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect
                    x="4.5"
                    y="6.5"
                    width="15"
                    height="11"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M5.5 7.8L12 12.5L18.5 7.8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{MOC_MAY_CONTACT.email}</span>
              </a>
            </div>
          </div>

          <div className="footer-group">
            <h3 className="footer-group-title">Địa chỉ nhà hàng</h3>
            <a
              href={MOC_MAY_CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-address-link"
            >
              <svg className="footer-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21C16 16.4 18 13.1 18 9.8C18 6.4 15.3 3.8 12 3.8C8.7 3.8 6 6.4 6 9.8C6 13.1 8 16.4 12 21Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <circle cx="12" cy="9.8" r="2.2" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span>{MOC_MAY_CONTACT.address}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
