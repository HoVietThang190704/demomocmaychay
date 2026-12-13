import React from 'react';
import { HIGHLIGHTS } from '@/data/mocMayContent';

export function HighlightsIntroSection() {
  const mainFeature = HIGHLIGHTS[3] || HIGHLIGHTS[0];
  const dishFeature = HIGHLIGHTS[0];
  const localFeature = HIGHLIGHTS[1];

  return (
    <section className="bento-intro-section" id="ve-moc-may">
      <div className="container">
        {/* Editorial Section Heading */}
        <div className="bento-header">
          <span className="section-eyebrow">Tinh thần Mộc &amp; Mây</span>
          <h2 className="bento-main-title">
            Ăn lành, sống nhẹ, an nhiên mỗi ngày
          </h2>
          <p className="bento-main-lead">
            Có những điều đẹp đẽ bắt đầu từ sự giản đơn — một chút thanh lành của rau củ, hương thơm
            dịu nhẹ của nấm tươi và sự chăm chút như bữa cơm người thân nấu ở nhà.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid (replaces Hum's 4 circular badges + thin line) */}
        <div className="bento-grid">
          {/* Large Left Feature Card (Forest Green & Photo Split) */}
          <article className="bento-card bento-card--hero-green">
            <div className="bento-card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mainFeature.image} alt={mainFeature.alt} loading="lazy" />
            </div>
            <div className="bento-card-content">
              <span className="bento-kicker">01 · NẤU ĂN NHƯ Ở NHÀ</span>
              <h3>Nơi sum vầy gia đình &amp; những cuộc hẹn dịu dàng</h3>
              <p>
                Giữa nhịp sống vội vã, Mộc Mây giữ cho bạn một góc bàn gỗ ấm đèn vàng, chén trà thơm
                và mâm cơm chay nóng hổi vừa dọn ra từ gian bếp.
              </p>
              <a href="#mam-com-nha" className="bento-inline-link">
                <span>Xem các mâm cơm nhà gợi ý</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          {/* Top-Right Wide Card (Warm Rice Paper + Double Border) */}
          <article className="bento-card bento-card--paper">
            <div className="bento-paper-inner">
              <div className="bento-paper-copy">
                <span className="bento-kicker bento-kicker--brown">02 · VỊ NGỌT NGUYÊN BẢN</span>
                <h3>Thanh đạm từ rau củ, không cầu kỳ gia vị công nghiệp</h3>
                <p>
                  Nước dùng tại Mộc Mây được ninh chậm nhiều giờ từ củ quả và nấm tươi, giữ trọn hậu
                  ngọt tự nhiên, nhẹ bụng và lành tính cho mọi lứa tuổi.
                </p>
              </div>
              <div className="bento-paper-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={dishFeature.image} alt={dishFeature.alt} loading="lazy" />
              </div>
            </div>
          </article>

          {/* Bottom-Right Tile 1: Wood Brown Accent Tile */}
          <article className="bento-card bento-card--wood">
            <span className="bento-kicker">03 · BẾP MỘC TÂN AN</span>
            <h3>Chăm chút từng thố kho, bát canh nóng</h3>
            <p>
              Từ thố Mít Kho Tộ, đĩa Rau Củ Kho Quẹt đến nồi Lẩu Dưỡng Sinh đều được chế biến ngay
              khi khách gọi món.
            </p>
          </article>

          {/* Bottom-Right Tile 2: Soft Beige Ingredient Tile */}
          <article className="bento-card bento-card--soft">
            <div className="bento-soft-top">
              <span className="bento-kicker bento-kicker--green">04 · NÔNG SẢN VIỆT</span>
              <div className="bento-mini-arch">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={localFeature.image} alt={localFeature.alt} loading="lazy" />
              </div>
            </div>
            <h3>Gạo dẻo · Nấm sạch · Sen thuần khiết</h3>
            <p>Tuyển chọn mỗi sáng từ những vùng nguyên liệu bản địa tươi lành.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
