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
  addItem: () => { },
  updateQty: () => { },
  removeItem: () => { },
  clearCart: () => { },
  openCart: () => { },
  closeCart: () => { },
  isCartOpen: false,
  openBooking: () => { },
  closeBooking: () => { },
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
  const [todayStr, setTodayStr] = useState('');
  const [bookingConfirmation, setBookingConfirmation] = useState('');
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = React.useRef<number | null>(null);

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
      setShowScrollTop((window.scrollY || window.pageYOffset) > 320);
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
  }, []);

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

  const closeBooking = useCallback(() => {
    setDragY(0);
    setIsDragging(false);
    setIsBookingOpen(false);
  }, []);

  const handleSheetTouchStart = (e: React.TouchEvent) => {
    if (!e.touches[0]) return;
    dragStartY.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleSheetTouchMove = (e: React.TouchEvent) => {
    if (dragStartY.current === null || !e.touches[0]) return;
    const delta = e.touches[0].clientY - dragStartY.current;
    if (delta > 0) {
      setDragY(delta);
    }
  };

  const handleSheetTouchEnd = () => {
    setIsDragging(false);
    dragStartY.current = null;
    if (dragY > 72) {
      closeBooking();
    } else {
      setDragY(0);
    }
  };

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

      {/* Desktop Floating Actions: Cart + Đặt bàn */}
      <div className="floating-actions">
        <button
          type="button"
          className="floating-pill floating-pill--cart"
          onClick={openCart}
          aria-label="Mở giỏ hàng đặt món"
        >
          <span>Giỏ hàng ({totalItems})</span>
          {subtotal > 0 && <span>· {formatVnd(subtotal)}</span>}
        </button>

        <button
          type="button"
          className="floating-pill floating-pill--booking"
          onClick={() => openBooking()}
        >
          Đặt bàn tại quán
        </button>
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

      {/* Mobile Fixed Bottom Dual Bar */}
      <div className="mobile-bottom-bar" aria-label="Tác vụ nhanh">
        <button
          type="button"
          className="mobile-bar-btn mobile-bar-btn--primary"
          onClick={() => openBooking()}
        >
          Đặt bàn
        </button>
        <button
          type="button"
          className="mobile-bar-btn mobile-bar-btn--secondary"
          onClick={openCart}
        >
          Giỏ hàng ({totalItems})
        </button>
      </div>

      {/* Interactive Reservation Modal (Desktop Centered / Mobile Bottom Sheet) */}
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
        <div
          className="modal-card"
          style={
            dragY > 0
              ? {
                  transform: `translateY(${dragY}px)`,
                  transition: isDragging ? 'none' : undefined,
                }
              : undefined
          }
        >
          {/* Mobile Bottom Sheet Drag Handle + Header swipe zone */}
          <div
            className="sheet-swipe-area"
            onTouchStart={handleSheetTouchStart}
            onTouchMove={handleSheetTouchMove}
            onTouchEnd={handleSheetTouchEnd}
          >
            <div className="sheet-grabber-zone" aria-hidden="true">
              <span className="sheet-grabber" />
            </div>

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
              <div className="modal-header-text">
                <h2 className="modal-title" id="bookingModalTitle">
                  Đặt bàn tại Mộc Mây Chay
                </h2>
                <p className="modal-subtitle">{MOC_MAY_CONTACT.address}</p>
              </div>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleBookingSubmit}>
            <div className="modal-scroll-body">
              <div className="form-row form-row--3col">
                <label className="form-field form-field--date">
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

              {bookingConfirmation && <p className="booking-success">{bookingConfirmation}</p>}
            </div>

            <div className="modal-sticky-footer">
              <button type="submit" className="booking-submit-btn">
                Xác nhận đặt bàn
              </button>
            </div>
          </form>
        </div>
      </div>
    </ShopContext.Provider>
  );
}
