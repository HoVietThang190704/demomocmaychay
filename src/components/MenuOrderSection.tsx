'use client';

import React, { useMemo, useState } from 'react';
import {
  FAMILY_COMBOS,
  MENU_CATEGORIES,
  MENU_DISHES,
  MenuCategoryId,
  MenuDish,
  formatVnd,
} from '@/data/mocMayContent';
import { useShop } from '@/components/ShopContext';

export function MenuOrderSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const { cart, totalItems, addItem, addBatchItems, updateQty, openCart, openBooking } = useShop();

  const resolvedCombos = useMemo(() => {
    return FAMILY_COMBOS.map((combo) => {
      const entries = combo.items
        .map((entry) => {
          const dish = MENU_DISHES.find((d) => d.id === entry.dishId);
          return dish ? { dish, quantity: entry.quantity } : null;
        })
        .filter((e): e is { dish: MenuDish; quantity: number } => Boolean(e));

      const totalPrice = entries.reduce(
        (sum, e) => sum + (e.dish.price || 0) * e.quantity,
        0
      );

      return { ...combo, entries, totalPrice };
    });
  }, []);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_DISHES.filter((dish) => {
      const matchCategory = activeCategory === 'all' || dish.category === activeCategory;
      const matchQuery =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        (dish.shortNote && dish.shortNote.toLowerCase().includes(q)) ||
        dish.categoryLabel.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  const isFiltering = activeCategory !== 'all' || searchQuery.trim().length > 0;
  const visibleDishes =
    !isFiltering && !showAll ? filteredDishes.slice(0, 9) : filteredDishes;

  const getQtyInCart = (dishId: string) => {
    return cart.find((item) => item.dish.id === dishId)?.quantity || 0;
  };

  return (
    <section className="menu-section" id="thuc-don" aria-label="Thực đơn và đặt món online">
      <div className="container">
        {/* PART 1: MÂM CƠM NHÀ GỢI Ý (CURATED FAMILY COMBOS) */}
        <div className="combos-block" id="mam-com-nha">
          <header className="menu-header">
            <span className="section-eyebrow">Gợi ý sum vầy từ bếp Mộc Mây</span>
            <h2 className="menu-title">Mâm cơm nhà trọn vị</h2>
            <p className="menu-subtitle">
              Được phối sẵn cân bằng giữa món kho đậm đà, món xào thanh ngọt, canh nóng và thức
              uống thảo mộc — chỉ 1 chạm để thêm trọn mâm vào giỏ hàng.
            </p>
          </header>

          <div className="combos-grid">
            {resolvedCombos.map((combo) => (
              <article key={combo.id} className="combo-card">
                <div className="combo-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={combo.coverImage} alt={combo.name} loading="lazy" />
                  <span className="combo-badge">{combo.badge}</span>
                </div>

                <div className="combo-body">
                  <span className="combo-serving">{combo.servingLabel}</span>
                  <h3 className="combo-title">{combo.name}</h3>
                  <p className="combo-desc">{combo.description}</p>

                  <ul className="combo-dishes-list">
                    {combo.entries.map(({ dish, quantity }) => (
                      <li key={dish.id}>
                        <span className="combo-dish-bullet" aria-hidden="true">
                          ✦
                        </span>
                        <span className="combo-dish-name">
                          {quantity}× {dish.name}
                        </span>
                        {dish.price !== null && (
                          <span className="combo-dish-price">
                            {formatVnd(dish.price * quantity)}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="combo-footer">
                    <div className="combo-price-block">
                      <span className="combo-price-label">Trọn mâm</span>
                      <strong className="combo-price-value">
                        {formatVnd(combo.totalPrice)}
                      </strong>
                    </div>
                    <button
                      type="button"
                      className="combo-order-btn"
                      onClick={() => addBatchItems(combo.entries, combo.name)}
                    >
                      + Đặt trọn mâm
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Ornamental Divider between Combos & À-la-carte */}
        <div className="ornamental-divider" id="thuc-don-goi-mon" aria-hidden="true">
          <span className="ornamental-line" />
          <span className="ornamental-diamond">❖</span>
          <span className="ornamental-line" />
        </div>

        {/* PART 2: THỰC ĐƠN GỌI MÓN LẺ + STICKY FILTER BAR */}
        <header className="menu-header menu-header--alacarte">
          <span className="section-eyebrow">Thực đơn gọi món lẻ</span>
          <h2 className="menu-title">Thanh lành từ những điều gần gũi</h2>
          <p className="menu-subtitle">
            Tự tay chọn lựa từ {MENU_DISHES.length} món chay nấu mới mỗi ngày của Mộc Mây và thanh
            toán trực tuyến qua VietQR, MoMo hoặc COD.
          </p>
        </header>

        <div className="menu-sticky-bar">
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

          <div className="menu-search-box">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M16 16L20.5 20.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm món: nấm, kho tộ, lẩu..."
              aria-label="Tìm kiếm món chay"
            />
            {searchQuery && (
              <button
                type="button"
                className="menu-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {visibleDishes.length === 0 ? (
          <div className="menu-empty-search">
            <p>Không tìm thấy món phù hợp với từ khóa “{searchQuery}”.</p>
            <button
              type="button"
              className="menu-more-btn"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
            >
              Xem lại toàn bộ thực đơn
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {visibleDishes.map((dish) => {
              const qty = getQtyInCart(dish.id);
              return (
                <article key={dish.id} className="dish-card">
                  <div className="dish-image-wrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={dish.image} alt={dish.name} loading="lazy" />
                    <span className="dish-category-tag">{dish.categoryLabel}</span>
                    {dish.featured && <span className="dish-featured-tag">Món yêu thích</span>}
                  </div>

                  <div className="dish-body">
                    <h3 className="dish-name">{dish.name}</h3>
                    <p className="dish-note">{dish.shortNote}</p>

                    <div className="dish-footer">
                      {dish.price !== null ? (
                        <span className="dish-price">{formatVnd(dish.price)}</span>
                      ) : (
                        <span className="dish-price dish-price--contact">Theo mùa · Liên hệ</span>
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
                            + Thêm món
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
        )}

        <div className="menu-footer-cta">
          {!isFiltering && !showAll && filteredDishes.length > 9 && (
            <button
              type="button"
              className="menu-more-btn"
              onClick={() => setShowAll(true)}
            >
              Xem trọn bộ {filteredDishes.length} món thực đơn
            </button>
          )}

          <button type="button" className="menu-open-cart-btn" onClick={openCart}>
            Mở giỏ hàng &amp; Thanh toán ({totalItems})
          </button>
        </div>
      </div>
    </section>
  );
}
