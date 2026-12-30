import Icon from "../../components/Icon.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";

function Stars({ count }) {
  const { t } = useLanguage();
  return (
    <span className="stars" aria-label={t("eshop.starsLabel", { count })}>
      {[1, 2, 3, 4, 5].map(i => (
        <Icon key={i} name="star" className={i <= count ? "on" : ""} />
      ))}
    </span>
  );
}

export default function ShopPage({ shop, openSection, onOpen, onBuy }) {
  const { t, content, formatPrice } = useLanguage();
  const { SECTIONS } = content;
  const p = shop.product;
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  return (
    <div className="browser">
      <div className="browser-tabs">
        <span className="win-dots"><i></i><i></i><i></i></span>
        <div className="browser-tab"><Icon name="store" /> {shop.name}</div>
      </div>
      <div className="browser-nav">
        <span className="nav-btns"><Icon name="arrowLeft" /><Icon name="arrowRight" /><Icon name="rotate" /></span>
        <div className="address-bar">
          <span className="lock-btn"><Icon name="lock" /></span>
          <div className="url-bar">https://{shop.domain}</div>
        </div>
      </div>

      <div className="browser-page shop-page" style={{ "--brand": shop.color }}>
        <div className="site-header"><Icon name="store" /> {shop.name}</div>
        {shop.banner && <div className="shop-banner"><Icon name="clock" /> {shop.banner}</div>}

        <div className="shop-product">
          <div className="shop-image"><Icon name="package" /></div>
          <div className="shop-info">
            <h2>{p.name}</h2>
            <div className="shop-prices">
              <span className="shop-price">{formatPrice(p.price)}</span>
              {p.oldPrice && <span className="shop-old">{formatPrice(p.oldPrice)}</span>}
              {discount > 0 && <span className="shop-discount">−{discount} %</span>}
            </div>
            <button className="site-btn" onClick={onBuy}><Icon name="cart" /> {t("eshop.buy")}</button>
          </div>
        </div>

        <div className="shop-tabs">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              className={"shop-tab" + (openSection === s.id ? " active" : "")}
              onClick={() => onOpen(s.id)}
            >
              <Icon name={s.icon} /> {s.label}
            </button>
          ))}
        </div>

        {openSection && (
          <div className="shop-panel">
            {openSection === "reviews" ? (
              <>
                {shop.sections.reviews.length === 0 && <p className="shop-empty">{t("eshop.noReviews")}</p>}
                {shop.sections.reviews.map((r, i) => (
                  <div key={i} className="review-item">
                    <div className="review-head"><strong>{r.name}</strong> <Stars count={r.stars} /></div>
                    <p>{r.text}</p>
                  </div>
                ))}
                <p className="shop-note"><Icon name="search" /> {shop.sections.reviewsNote}</p>
              </>
            ) : (
              <p>{shop.sections[openSection]}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
