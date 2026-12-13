'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  MOC_MAY_ASSETS,
  MOC_MAY_CONTACT,
  MenuDish,
  formatVnd,
} from '@/data/mocMayContent';

export interface CartItem {
  dish: MenuDish;
  quantity: number;
}

interface ShopContextValue {
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (dish: MenuDish) => void;
  addBatchItems: (entries: { dish: MenuDish; quantity: number }[], label?: string) => void;
  updateQty: (dishId: string, delta: number) => void;
  removeItem: (dishId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  isCartOpen: boolean;
  openBooking: (prefillDish?: string) => void;
  closeBooking: () => void;
}

const ShopContext = createContext<ShopContextValue>({
  cart: [],
  totalItems: 0,
  subtotal: 0,
  addItem: () => {},
  addBatchItems: () => {},
  updateQty: () => {},
  removeItem: () => {},
  clearCart: () => {},
  openCart: () => {},
  closeCart: () => {},
  isCartOpen: false,
  openBooking: () => {},
  closeBooking: () => {},
});

export function useShop() {
  return useContext(ShopContext);
}

const STORAGE_KEY = 'mocmay_chay_cart_v1';

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPrefillNote, setBookingPrefillNote] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showDock, setShowDock] = useState(false);
  const [todayStr, setTodayStr] = useState('');
  const [bookingConfirmation, setBookingConfirmation] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    setTodayStr(new Date().toISOString().split('T')[0]);
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setShowDock(y > 220);
      setShowScrollTop(y > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!isBookingOpen && !isCartOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsBookingOpen(false);
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isBookingOpen, isCartOpen]);

  const addItem = useCallback((dish: MenuDish) => {
    if (dish.price === null) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { dish, quantity: 1 }];
    });
    setToastMessage(`Đã thêm "${dish.name}" vào giỏ`);
  }, []);

  const addBatchItems = useCallback(
    (entries: { dish: MenuDish; quantity: number }[], label?: string) => {
      const valid = entries.filter((e) => e.dish.price !== null && e.quantity > 0);
      if (valid.length === 0) return;
      setCart((prev) => {
        const next = [...prev];
        for (const entry of valid) {
          const idx = next.findIndex((item) => item.dish.id === entry.dish.id);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: next[idx].quantity + entry.quantity,
            };
          } else {
            next.push({ dish: entry.dish, quantity: entry.quantity });
          }
        }
        return next;
      });
      setToastMessage(label ? `Đã thêm trọn "${label}" vào giỏ` : 'Đã thêm mâm cơm vào giỏ');
    },
    []
  );

  const updateQty = useCallback((dishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.dish.id === dishId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((dishId: string) => {
    setCart((prev) => prev.filter((item) => item.dish.id !== dishId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const openCart = useCallback(() => {
    setIsBookingOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openBooking = useCallback((prefillDish?: string) => {
    setIsCartOpen(false);
    setBookingConfirmation('');
    setBookingPrefillNote(
      prefillDish ? `Tôi muốn đặt trước / hỏi giá món: ${prefillDish}.` : ''
    );
    setIsBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => setIsBookingOpen(false), []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.dish.price || 0) * item.quantity, 0),
    [cart]
  );

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || 'Quý khách');
    const date = String(data.get('date') || '');
    const time = String(data.get('time') || '');
    const guests = String(data.get('guests') || '');

    setBookingConfirmation(
      `Cảm ơn ${name}! Mộc Mây Chay đã ghi nhận yêu cầu đặt bàn (${guests}) vào lúc ${time} ngày ${date}. Nhân viên sẽ liên hệ qua số ${MOC_MAY_CONTACT.phoneDisplay} để xác nhận sớm nhất.`
    );
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        totalItems,
        subtotal,
        addItem,
        addBatchItems,
        updateQty,
        removeItem,
        clearCart,
        openCart,
        closeCart,
        isCartOpen,
        openBooking,
        closeBooking,
      }}
    >
      {children}

      {/* Micro Toast Feedback */}
      <div
        className={`order-toast ${toastMessage ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        <span className="order-toast-dot" aria-hidden="true" />
        <span>{toastMessage}</span>
      </div>

      {/* Centered Floating Order Dock (slides in smoothly after scrolling past Hero) */}
      <div
        className={`floating-dock-wrap ${showDock ? 'is-visible' : ''}`}
        aria-label="Thanh tác vụ nhanh Mộc Mây"
      >
        <div className="floating-dock">
          <a href="#thuc-don" className="dock-action dock-action--menu">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7H20M4 12H16M4 17H13"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
            <span>Thực đơn</span>
          </a>

          <span className="dock-divider" aria-hidden="true" />

          <button
            type="button"
            className="dock-action dock-action--booking"
            onClick={() => openBooking()}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="4"
                y="5"
                width="16"
                height="15"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M8 3.5V6.5M16 3.5V6.5M4 9.5H20"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>Đặt bàn</span>
          </button>

          <button
            type="button"
            className={`dock-cart-pill ${totalItems > 0 ? 'has-items' : ''}`}
            onClick={openCart}
            aria-label={`Mở giỏ hàng (${totalItems} món)`}
          >
            <span className="dock-cart-badge">{totalItems}</span>
            <span className="dock-cart-label">
              {totalItems > 0 ? `Giỏ hàng · ${formatVnd(subtotal)}` : 'Giỏ hàng'}
            </span>
          </button>
        </div>
      </div>

      {/* Scroll-to-Top Circle Button */}
      <button
        type="button"
        className={`scroll-top-btn ${showScrollTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Cuộn lên đầu trang"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 15L12 9L18 15"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Interactive Reservation Modal */}
      <div
        className={`modal-overlay ${isBookingOpen ? 'is-open' : ''}`}
        aria-hidden={!isBookingOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bookingModalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeBooking();
        }}
      >
        <div className="modal-card">
          <button
            type="button"
            className="modal-close"
            onClick={closeBooking}
            aria-label="Đóng cửa sổ đặt bàn"
          >
            ✕
          </button>
          <div className="modal-header">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MOC_MAY_ASSETS.logo} alt="Mộc Mây Chay" className="modal-logo" />
            <h2 className="modal-title" id="bookingModalTitle">
              Đặt bàn tại Mộc Mây Chay
            </h2>
            <p className="modal-subtitle">{MOC_MAY_CONTACT.address}</p>
          </div>

          <form className="booking-form" onSubmit={handleBookingSubmit}>
            <div className="form-row form-row--3col">
              <label className="form-field">
                <span>Ngày dùng bữa</span>
                <input
                  type="date"
                  name="date"
                  defaultValue={todayStr}
                  min={todayStr || undefined}
                  required
                />
              </label>
              <label className="form-field">
                <span>Giờ đến</span>
                <select name="time" defaultValue="18:30" required>
                  <option value="09:00">09:00</option>
                  <option value="11:30">11:30</option>
                  <option value="12:30">12:30</option>
                  <option value="18:00">18:00</option>
                  <option value="18:30">18:30</option>
                  <option value="19:30">19:30</option>
                </select>
              </label>
              <label className="form-field">
                <span>Số khách</span>
                <select name="guests" defaultValue="2 khách" required>
                  <option value="2 khách">2 khách</option>
                  <option value="3 - 4 khách">3 - 4 khách</option>
                  <option value="5 - 8 khách">5 - 8 khách</option>
                  <option value="Trên 8 khách">Trên 8 khách</option>
                </select>
              </label>
            </div>

            <div className="form-row form-row--2col">
              <label className="form-field">
                <span>Họ và tên</span>
                <input type="text" name="name" placeholder="Nhập họ tên quý khách" required />
              </label>
              <label className="form-field">
                <span>Số điện thoại / Zalo</span>
                <input type="tel" name="phone" placeholder="09xx xxx xxx" required />
              </label>
            </div>

            <div className="form-row">
              <label className="form-field">
                <span>Lời nhắn (đặt món trước, lưu ý ăn chay...)</span>
                <textarea
                  name="note"
                  rows={2}
                  value={bookingPrefillNote}
                  onChange={(e) => setBookingPrefillNote(e.target.value)}
                  placeholder="Ghi chú thêm cho Mộc Mây..."
                />
              </label>
            </div>

            <button type="submit" className="booking-submit-btn">
              Xác nhận đặt bàn
            </button>
            {bookingConfirmation && <p className="booking-success">{bookingConfirmation}</p>}
          </form>
        </div>
      </div>
    </ShopContext.Provider>
  );
}
