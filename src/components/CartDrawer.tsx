'use client';

import React, { useMemo, useState } from 'react';
import { MOC_MAY_CONTACT, formatVnd } from '@/data/mocMayContent';
import { useShop } from '@/components/ShopContext';

type CheckoutStep = 'cart' | 'checkout' | 'success';
type FulfillmentType = 'delivery' | 'pickup';
type PaymentMethod = 'vietqr' | 'momo' | 'cod';

interface CompletedOrder {
  code: string;
  customerName: string;
  phone: string;
  address: string;
  fulfillment: FulfillmentType;
  paymentMethod: PaymentMethod;
  total: number;
  itemCount: number;
}

export function CartDrawer() {
  const {
    cart,
    totalItems,
    subtotal,
    updateQty,
    removeItem,
    clearCart,
    isCartOpen,
    closeCart,
  } = useShop();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('vietqr');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);
  const [copiedNote, setCopiedNote] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = React.useRef<number | null>(null);

  const shippingFee = useMemo(() => {
    if (fulfillment === 'pickup' || subtotal === 0 || subtotal >= 300000) return 0;
    return 15000;
  }, [fulfillment, subtotal]);

  const grandTotal = subtotal + shippingFee;

  const draftOrderCode = useMemo(() => {
    const suffix = String((subtotal % 9000) + 1000);
    return `MM${suffix}`;
  }, [subtotal]);

  const handleClose = () => {
    setDragY(0);
    setIsDragging(false);
    closeCart();
    if (step === 'success') {
      setStep('cart');
    }
  };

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
      handleClose();
    } else {
      setDragY(0);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const customerName = String(form.get('customerName') || 'Quý khách');
    const phone = String(form.get('phone') || '');
    const address =
      fulfillment === 'delivery'
        ? String(form.get('address') || '')
        : 'Nhận trực tiếp tại Mộc Mây Chay (96 Hùng Vương)';

    const code = `MM${Math.floor(100000 + Math.random() * 900000)}`;

    setCompletedOrder({
      code,
      customerName,
      phone,
      address,
      fulfillment,
      paymentMethod,
      total: grandTotal,
      itemCount: totalItems,
    });
    clearCart();
    setStep('success');
  };

  const copyTransferNote = () => {
    try {
      navigator.clipboard?.writeText(`${draftOrderCode} MOC MAY CHAY`);
      setCopiedNote(true);
      setTimeout(() => setCopiedNote(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const paymentLabelMap: Record<PaymentMethod, string> = {
    vietqr: 'Chuyển khoản ngân hàng (VietQR)',
    momo: 'Ví điện tử MoMo / ZaloPay',
    cod: 'Thanh toán khi nhận hàng (COD)',
  };

  return (
    <>
      <div
        className={`cart-backdrop ${isCartOpen ? 'is-open' : ''}`}
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer ${isCartOpen ? 'is-open' : ''}`}
        aria-label="Giỏ hàng và thanh toán online"
        style={
          dragY > 0
            ? {
                transform: `translateY(${dragY}px)`,
                transition: isDragging ? 'none' : undefined,
              }
            : undefined
        }
      >
        <div
          className="cart-sheet-top"
          onTouchStart={handleSheetTouchStart}
          onTouchMove={handleSheetTouchMove}
          onTouchEnd={handleSheetTouchEnd}
        >
          <div className="sheet-grabber-zone sheet-grabber-zone--green" aria-hidden="true">
            <span className="sheet-grabber sheet-grabber--light" />
          </div>
          <div className="cart-drawer-header">
            <h2 className="cart-drawer-title">
              {step === 'cart' && `Giỏ hàng Mộc Mây (${totalItems})`}
              {step === 'checkout' && 'Thanh toán đơn hàng'}
              {step === 'success' && 'Đặt hàng thành công'}
            </h2>
            <button
              type="button"
              className="cart-drawer-close"
              onClick={handleClose}
              aria-label="Đóng giỏ hàng"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="cart-steps-bar">
          <div className={`cart-step-pill ${step === 'cart' ? 'is-active' : ''}`}>
            1. Giỏ hàng
          </div>
          <div className={`cart-step-pill ${step === 'checkout' ? 'is-active' : ''}`}>
            2. Thanh toán
          </div>
          <div className={`cart-step-pill ${step === 'success' ? 'is-active' : ''}`}>
            3. Hoàn tất
          </div>
        </div>

        <div className="cart-drawer-body">
          {step === 'cart' && cart.length === 0 && (
            <div className="cart-empty">
              <p className="cart-empty-title">Giỏ hàng của bạn đang trống</p>
              <p className="cart-empty-text">
                Hãy chọn những món chay thanh lành từ thực đơn Mộc Mây để đặt giao tận nơi hoặc dùng
                tại quán.
              </p>
              <a
                href="#thuc-don"
                className="cart-empty-btn"
                onClick={() => closeCart()}
              >
                Xem thực đơn ngay
              </a>
            </div>
          )}

          {step === 'cart' && cart.length > 0 && (
            <>
              <div className="cart-items-list">
                {cart.map(({ dish, quantity }) => (
                  <div key={dish.id} className="cart-item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={dish.image} alt={dish.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <span className="cart-item-name">{dish.name}</span>
                        <button
                          type="button"
                          className="cart-item-remove"
                          onClick={() => removeItem(dish.id)}
                        >
                          Xóa
                        </button>
                      </div>
                      <p className="cart-item-price">
                        {dish.price !== null ? formatVnd(dish.price) : 'Liên hệ'}
                      </p>
                      <div className="cart-item-bottom">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() => updateQty(dish.id, -1)}
                            aria-label={`Giảm số lượng ${dish.name}`}
                          >
                            −
                          </button>
                          <span>{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(dish.id, 1)}
                            aria-label={`Tăng số lượng ${dish.name}`}
                          >
                            +
                          </button>
                        </div>
                        <span className="cart-item-subtotal">
                          {formatVnd((dish.price || 0) * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="fulfillment-toggle" role="group" aria-label="Hình thức nhận món">
                <button
                  type="button"
                  className={`fulfillment-btn ${fulfillment === 'delivery' ? 'is-active' : ''}`}
                  onClick={() => setFulfillment('delivery')}
                >
                  Giao tận nơi
                </button>
                <button
                  type="button"
                  className={`fulfillment-btn ${fulfillment === 'pickup' ? 'is-active' : ''}`}
                  onClick={() => setFulfillment('pickup')}
                >
                  Nhận / Dùng tại quán
                </button>
              </div>
            </>
          )}

          {step === 'checkout' && (
            <form id="onlineCheckoutForm" className="checkout-form" onSubmit={handlePlaceOrder}>
              <label className="form-field">
                <span>Họ và tên người nhận</span>
                <input
                  type="text"
                  name="customerName"
                  placeholder="Ví dụ: Nguyễn Minh An"
                  required
                />
              </label>

              <label className="form-field">
                <span>Số điện thoại / Zalo</span>
                <input type="tel" name="phone" placeholder="09xx xxx xxx" required />
              </label>

              {fulfillment === 'delivery' ? (
                <label className="form-field">
                  <span>Địa chỉ giao hàng</span>
                  <input
                    type="text"
                    name="address"
                    placeholder="Số nhà, đường, phường/xã..."
                    required
                  />
                </label>
              ) : (
                <label className="form-field">
                  <span>Thời gian đến quán dự kiến</span>
                  <input type="text" name="pickupTime" placeholder="Ví dụ: 12:00 hôm nay" />
                </label>
              )}

              <label className="form-field">
                <span>Ghi chú cho bếp (ít cay, không hành...)</span>
                <textarea name="note" rows={2} placeholder="Ghi chú thêm cho Mộc Mây..." />
              </label>

              <div className="form-field">
                <span>Phương thức thanh toán online</span>
                <div className="payment-methods">
                  <label
                    className={`payment-option ${paymentMethod === 'vietqr' ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'vietqr'}
                      onChange={() => setPaymentMethod('vietqr')}
                    />
                    <div>
                      <div className="payment-option-title">Chuyển khoản nhanh VietQR</div>
                      <div className="payment-option-desc">
                        Quét mã QR ngân hàng — xác nhận tự động
                      </div>
                    </div>
                  </label>

                  <label
                    className={`payment-option ${paymentMethod === 'momo' ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'momo'}
                      onChange={() => setPaymentMethod('momo')}
                    />
                    <div>
                      <div className="payment-option-title">Ví MoMo / ZaloPay</div>
                      <div className="payment-option-desc">
                        Thanh toán qua số ví {MOC_MAY_CONTACT.phoneDisplay}
                      </div>
                    </div>
                  </label>

                  <label
                    className={`payment-option ${paymentMethod === 'cod' ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <div>
                      <div className="payment-option-title">Thanh toán khi nhận hàng (COD)</div>
                      <div className="payment-option-desc">Tiền mặt hoặc quẹt mã lúc nhận món</div>
                    </div>
                  </label>
                </div>
              </div>

              {(paymentMethod === 'vietqr' || paymentMethod === 'momo') && (
                <div className="vietqr-box">
                  {/* Inline stylized QR matrix preview */}
                  <svg
                    width="112"
                    height="112"
                    viewBox="0 0 112 112"
                    fill="none"
                    aria-label="Mã QR thanh toán Mộc Mây Chay"
                  >
                    <rect width="112" height="112" rx="8" fill="#FFFFFF" stroke="#D8C7AE" />
                    <rect x="12" y="12" width="26" height="26" stroke="#1E462A" strokeWidth="4" />
                    <rect x="19" y="19" width="12" height="12" fill="#633D22" />
                    <rect x="74" y="12" width="26" height="26" stroke="#1E462A" strokeWidth="4" />
                    <rect x="81" y="19" width="12" height="12" fill="#633D22" />
                    <rect x="12" y="74" width="26" height="26" stroke="#1E462A" strokeWidth="4" />
                    <rect x="19" y="81" width="12" height="12" fill="#633D22" />
                    <rect x="46" y="16" width="8" height="8" fill="#1E462A" />
                    <rect x="58" y="16" width="8" height="8" fill="#633D22" />
                    <rect x="46" y="28" width="14" height="6" fill="#1E462A" />
                    <rect x="16" y="48" width="10" height="8" fill="#1E462A" />
                    <rect x="32" y="48" width="12" height="12" fill="#633D22" />
                    <rect x="50" y="46" width="14" height="14" fill="#1E462A" />
                    <rect x="70" y="48" width="10" height="8" fill="#633D22" />
                    <rect x="86" y="46" width="12" height="12" fill="#1E462A" />
                    <rect x="46" y="68" width="8" height="14" fill="#1E462A" />
                    <rect x="60" y="72" width="14" height="8" fill="#633D22" />
                    <rect x="80" y="70" width="16" height="10" fill="#1E462A" />
                    <rect x="50" y="88" width="20" height="8" fill="#1E462A" />
                    <rect x="78" y="86" width="18" height="12" fill="#633D22" />
                  </svg>
                  <div className="vietqr-info">
                    <strong>
                      {paymentMethod === 'vietqr'
                        ? 'MB Bank · STK: 0985749443'
                        : `Ví MoMo / ZaloPay: ${MOC_MAY_CONTACT.phoneDisplay}`}
                    </strong>
                    <div>Chủ tài khoản: MỘC MÂY CHAY</div>
                    <div>
                      Số tiền: <strong>{formatVnd(grandTotal)}</strong>
                    </div>
                    <div>
                      Nội dung CK: <strong>{draftOrderCode} MOC MAY CHAY</strong>{' '}
                      <button
                        type="button"
                        onClick={copyTransferNote}
                        style={{
                          textDecoration: 'underline',
                          color: '#1E462A',
                          fontWeight: 700,
                          marginLeft: 4,
                        }}
                      >
                        {copiedNote ? 'Đã sao chép' : 'Sao chép'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          )}

          {step === 'success' && completedOrder && (
            <div className="order-success-card">
              <div className="order-success-badge">✓</div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  color: 'var(--green-deep)',
                }}
              >
                Cảm ơn {completedOrder.customerName}!
              </h3>
              <span className="order-code-pill">Mã đơn: #{completedOrder.code}</span>
              <p style={{ fontSize: 15, color: 'var(--brown-body)' }}>
                Mộc Mây Chay đã tiếp nhận đơn hàng ({completedOrder.itemCount} món) và sẽ gọi xác
                nhận qua số <strong>{completedOrder.phone}</strong> trong ít phút.
              </p>

              <div className="order-summary-lines">
                <div>
                  <strong>Hình thức:</strong>{' '}
                  {completedOrder.fulfillment === 'delivery'
                    ? 'Giao tận nơi'
                    : 'Nhận / Dùng tại quán'}
                </div>
                <div>
                  <strong>Địa chỉ:</strong> {completedOrder.address}
                </div>
                <div>
                  <strong>Thanh toán:</strong> {paymentLabelMap[completedOrder.paymentMethod]}
                </div>
                <div>
                  <strong>Tổng thanh toán:</strong>{' '}
                  <span style={{ color: 'var(--green-deep)', fontWeight: 700 }}>
                    {formatVnd(completedOrder.total)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="cart-drawer-footer">
          {step === 'cart' && cart.length > 0 && (
            <>
              <div className="cart-summary-row">
                <span>Tạm tính</span>
                <span>{formatVnd(subtotal)}</span>
              </div>
              <div className="cart-summary-row">
                <span>
                  {fulfillment === 'delivery'
                    ? 'Phí giao hàng (miễn phí từ 300.000đ)'
                    : 'Nhận tại quán'}
                </span>
                <span>{shippingFee === 0 ? 'Miễn phí' : formatVnd(shippingFee)}</span>
              </div>
              <div className="cart-summary-total">
                <span>Tổng cộng</span>
                <span>{formatVnd(grandTotal)}</span>
              </div>
              <button
                type="button"
                className="cart-primary-btn"
                onClick={() => setStep('checkout')}
              >
                Tiến hành thanh toán online →
              </button>
            </>
          )}

          {step === 'checkout' && (
            <>
              <div className="cart-summary-total" style={{ marginBottom: 10 }}>
                <span>Số tiền thanh toán</span>
                <span>{formatVnd(grandTotal)}</span>
              </div>
              <button type="submit" form="onlineCheckoutForm" className="cart-primary-btn">
                Xác nhận & Hoàn tất đơn hàng
              </button>
              <button
                type="button"
                className="cart-secondary-btn"
                onClick={() => setStep('cart')}
              >
                ← Quay lại giỏ hàng
              </button>
            </>
          )}

          {step === 'success' && (
            <button
              type="button"
              className="cart-primary-btn"
              onClick={() => {
                setStep('cart');
                closeCart();
              }}
            >
              Tiếp tục khám phá thực đơn
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
