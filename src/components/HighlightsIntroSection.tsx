import React from 'react';
import { HIGHLIGHTS } from '@/data/mocMayContent';

export function HighlightsIntroSection() {
  return (
    <section className="intro-section" id="ve-moc-may">
      <div className="container">
        <div className="highlights-grid">
          {HIGHLIGHTS.map((item) => (
            <article key={item.id} className="highlight-item">
              <div className="highlight-badge">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-caption">
                {item.captionLines.map((line, idx) => (
                  <React.Fragment key={idx}>
                    {line}
                    {idx < item.captionLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </article>
          ))}
        </div>

        <div className="section-divider" aria-hidden="true" />

        <div className="brand-intro">
          <h1 className="brand-title">
            Mộc Mây Chay – Tinh hoa Ẩm thực Chay
            <br />
            Ăn lành, sống nhẹ, an nhiên mỗi ngày
          </h1>
          <p className="brand-lead">
            Có những điều đẹp đẽ bắt đầu từ sự giản đơn. Một chút thanh lành của rau củ, hương thơm
            dịu nhẹ của nguyên liệu tự nhiên, cùng sự chăm chút trong từng cách nêm nếm, để mỗi
            món chay không chỉ trọn vẹn vị ngon mà còn giữ lại nét tinh khôi vốn có của đất trời.
            <br />
            Để giữa những bộn bề thường nhật, ta có thể ngồi xuống, thưởng thức một bữa ăn lành, và
            dành cho mình một khoảng lặng dịu dàng.
          </p>
        </div>
      </div>
    </section>
  );
}
