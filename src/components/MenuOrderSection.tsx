'use client';

import React, { useMemo, useState } from 'react';
import {
  MENU_CATEGORIES,
  MENU_DISHES,
  MenuCategoryId,
  formatVnd,
} from '@/data/mocMayContent';
import { useShop } from '@/components/ShopContext';
import { LotusCloudDivider } from '@/components/BotanicalMotifs';

export function MenuOrderSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [showAll, setShowAll] = useState(false);
  const { cart, totalItems, addItem, updateQty, openCart, openBooking } = useShop();

  const filteredDishes = useMemo(() => {
    if (activeCategory === 'all') return MENU_DISHES;
    return MENU_DISHES.filter((dish) => dish.category === activeCategory);
  }, [activeCategory]);

  const visibleDishes =
    activeCategory === 'all' && !showAll ? filteredDishes.slice(0, 9) : filteredDishes;

  const getQtyInCart = (dishId: string) => {
    return cart.find((item) => item.dish.id === dishId)?.quantity || 0;
  };

  return (
    <section className="menu-section" id="thuc-don" aria-label="Thực đơn và đặt món online">
      <div className="container">
        <header className="menu-header">
          <span className="section-eyebrow">Thực đơn Mộc Mây Chay</span>
          <h2 className="menu-title">
            <span className="nowrap">Thanh lành</span>{' '}
            <span className="nowrap">từ những điều gần gũi</span>
          </h2>
          <p className="menu-subtitle">
            Mỗi món ăn được nấu ấm nóng như bữa cơm nhà. Chọn món chay yêu thích để đặt giao tận nơi
            hoặc chuẩn bị trước khi ghé quán.
          </p>
          <LotusCloudDivider className="menu-header-divider" />
        </header>

        <div className="menu-tabs" role="tablist" aria-label="Danh mục món ăn">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`menu-tab-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.id);
                setShowAll(true);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {visibleDishes.map((dish) => {
            const qty = getQtyInCart(dish.id);
            return (
              <article key={dish.id} className="dish-card">
                <div className="dish-image-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={dish.image} alt={dish.name} loading="lazy" />
                  <span className="dish-category-tag">{dish.categoryLabel}</span>
                  {dish.featured && (
                    <span className="dish-featured-tag">Bếp khuyên dùng</span>
                  )}
                </div>

                <div className="dish-body">
                  <h3 className="dish-name">{dish.name}</h3>
                  <p className="dish-note">{dish.shortNote}</p>

                  <div className="dish-footer">
                    {dish.price !== null ? (
                      <span className="dish-price">{formatVnd(dish.price)}</span>
                    ) : (
                      <span className="dish-price dish-price--contact">Giá: Liên hệ</span>
                    )}

                    {dish.price !== null ? (
                      qty > 0 ? (
                        <div className="qty-stepper" aria-label={`Số lượng ${dish.name}`}>
                          <button
                            type="button"
                            onClick={() => updateQty(dish.id, -1)}
                            aria-label={`Giảm ${dish.name}`}
                          >
                            −
                          </button>
                          <span>{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(dish.id, 1)}
                            aria-label={`Tăng ${dish.name}`}
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="dish-add-btn"
                          onClick={() => addItem(dish)}
                        >
                          + Thêm vào giỏ
                        </button>
                      )
                    ) : (
                      <button
                        type="button"
                        className="dish-contact-btn"
                        onClick={() => openBooking(dish.name)}
                      >
                        Đặt trước
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="menu-footer-cta">
          {activeCategory === 'all' && !showAll && filteredDishes.length > 9 && (
            <button
              type="button"
              className="menu-more-btn"
              onClick={() => setShowAll(true)}
            >
              Xem toàn bộ {filteredDishes.length} món thực đơn
            </button>
          )}

          <button type="button" className="menu-open-cart-btn" onClick={openCart}>
            Mở giỏ hàng & Thanh toán ({totalItems})
          </button>
        </div>
      </div>
    </section>
  );
}
