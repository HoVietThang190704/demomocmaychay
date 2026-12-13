'use client';

import React, { useMemo, useState } from 'react';
import {
  INGREDIENT_PILLARS,
  MENU_DISHES,
  MenuDish,
  formatVnd,
} from '@/data/mocMayContent';
import { useShop } from '@/components/ShopContext';

export function PillarsSection() {
  const [selectedId, setSelectedId] = useState<number>(INGREDIENT_PILLARS[0]?.id ?? 1);
  const { cart, addItem, updateQty } = useShop();

  const activePillar = useMemo(
    () => INGREDIENT_PILLARS.find((p) => p.id === selectedId) || INGREDIENT_PILLARS[0],
    [selectedId]
  );

  const pairedDishes = useMemo(() => {
    return activePillar.pairedDishIds
      .map((id) => MENU_DISHES.find((d) => d.id === id))
      .filter((d): d is MenuDish => Boolean(d));
  }, [activePillar]);

  const getQtyInCart = (dishId: string) =>
    cart.find((item) => item.dish.id === dishId)?.quantity || 0;

  return (
    <section className="pillars-section" id="nguyen-lieu" aria-label="Câu chuyện nông sản Việt">
      <div className="container">
        <div className="pillars-header">
          <span className="section-eyebrow">Từ Đất Lành Đến Bàn Ăn</span>
          <h2 className="pillars-heading">Ba thức quà nuôi dưỡng vị chay Mộc Mây</h2>
          <p className="pillars-lead">
            Chạm vào từng nguyên liệu để khám phá câu chuyện bản địa và thưởng thức ngay những món
            ngon đặc trưng từ gian bếp nhà.
          </p>
        </div>

        {/* Interactive Ingredient Selector Tabs */}
        <div className="pillars-tabs" role="tablist" aria-label="Chọn nguyên liệu bản địa">
          {INGREDIENT_PILLARS.map((pillar) => {
            const isSelected = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`pillar-tab-card ${isSelected ? 'is-active' : ''}`}
                onClick={() => setSelectedId(pillar.id)}
              >
                <span className="pillar-tab-code">{pillar.code}</span>
                <div className="pillar-tab-info">
                  <strong>{pillar.title}</strong>
                  <span>{pillar.originTag}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Story + Dish Pairing Showcase */}
        <div className="pillar-showcase">
          <div className="pillar-story-col">
            <div className="pillar-arch-portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={activePillar.image} alt={activePillar.alt} />
              <span className="pillar-origin-pill">{activePillar.originTag}</span>
            </div>

            <div className="pillar-story-copy">
              <span className="pillar-subtitle">{activePillar.subtitle}</span>
              <h3 className="pillar-title">{activePillar.title}</h3>
              <p className="pillar-text">{activePillar.description}</p>
              <div className="pillar-chef-note">
                <strong>Gợi ý từ bếp Mộc Mây:</strong> {activePillar.chefNote}
              </div>
            </div>
          </div>

          <div className="pillar-pairing-col">
            <div className="pillar-pairing-head">
              <span className="pillar-pairing-eyebrow">MÓN NGON TỪ {activePillar.title.toUpperCase()}</span>
              <h4>Thưởng thức trọn vị nguyên bản</h4>
            </div>

            <div className="pillar-paired-list">
              {pairedDishes.map((dish) => {
                const qty = getQtyInCart(dish.id);
                return (
                  <div key={dish.id} className="paired-dish-row">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={dish.image} alt={dish.name} className="paired-dish-img" />
                    <div className="paired-dish-info">
                      <h5>{dish.name}</h5>
                      <p>{dish.shortNote}</p>
                      {dish.price !== null && (
                        <span className="paired-dish-price">{formatVnd(dish.price)}</span>
                      )}
                    </div>
                    <div className="paired-dish-action">
                      {dish.price !== null &&
                        (qty > 0 ? (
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
                            className="paired-add-btn"
                            onClick={() => addItem(dish)}
                          >
                            + Chọn món
                          </button>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
