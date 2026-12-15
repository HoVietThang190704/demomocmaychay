import React from 'react';
import { HIGHLIGHTS } from '@/data/mocMayContent';
import { LotusCloudDivider, MocMaySeal } from '@/components/BotanicalMotifs';

export function HighlightsIntroSection() {
  const mainArchImage = HIGHLIGHTS[0];
  const secondaryImage = HIGHLIGHTS[2];

  return (
    <section className="intro-section" id="ve-moc-may">
      <div className="container">
        <div className="intro-editorial-grid">
          {/* Left Column: Brand Story & Handwritten-feel Editorial Typography */}
          <div className="intro-story-col">
            <div className="intro-eyebrow-row">
              <MocMaySeal label="MỘC" />
              <span className="section-eyebrow">Gian bếp chay lành · Tân An</span>
            </div>

            <h1 className="brand-title">
              <span className="phrase-block">Nấu ăn như ở nhà</span>
              <span className="phrase-block">
                <span className="nowrap">Ăn lành,</span>{' '}
                <span className="nowrap">sống nhẹ,</span>{' '}
                <span className="nowrap">an nhiên</span>
              </span>
            </h1>

            <p className="brand-lead">
              Có những điều đẹp đẽ bắt đầu từ sự giản đơn. Một chút thanh lành của rau củ mới hái,
              hương thơm dịu nhẹ của nấm và sen đồng nội, cùng sự chăm chút trong từng cách nêm nếm
              — để mỗi món chay không chỉ trọn vẹn vị ngon mà còn giữ lại nét tinh khôi vốn có của
              đất trời.
            </p>

            <p className="brand-lead brand-lead--secondary">
              Giữa những bộn bề thường nhật, mời bạn ghé Mộc Mây ngồi xuống bên bàn gỗ ấm, thưởng
              thức một bữa cơm lành và dành cho mình một khoảng lặng thật êm.
            </p>

            {/* 2x2 Numbered Editorial Values replacing Hum's 4 circular icons */}
            <div className="editorial-values-grid">
              {HIGHLIGHTS.map((item, idx) => (
                <article key={item.id} className="editorial-value-item">
                  <span className="editorial-value-num">0{idx + 1}</span>
                  <div>
                    <h3 className="editorial-value-title">{item.title}</h3>
                    <p className="editorial-value-caption">{item.captionLines.join(' ')}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Layered Botanical Arch Collage */}
          <div className="intro-collage-col">
            <div className="arch-collage">
              <figure className="arch-collage-main">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mainArchImage.image} alt={mainArchImage.alt} loading="lazy" />
              </figure>

              <figure className="arch-collage-sub">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={secondaryImage.image} alt={secondaryImage.alt} loading="lazy" />
              </figure>

              <div className="arch-collage-note">
                <span className="arch-note-kicker">100% Thuần Thực Vật</span>
                <p>Không vị tinh cầu kỳ · Ngọt thanh từ rau củ, nấm tươi &amp; thảo mộc</p>
              </div>
            </div>
          </div>
        </div>

        <LotusCloudDivider className="intro-bottom-divider" />
      </div>
    </section>
  );
}
