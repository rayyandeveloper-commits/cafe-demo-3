import { useState } from "react";
import { menuItems } from "../data/menu";

/**
 * PromoCombo — "Best Seller Combo" banner.
 *
 * Maps to real menu items from the new printed menu:
 *   • Szechwan Chicken Pizza (₹159) — BEST SELLER
 *   • Chicken Leg            (₹75)  — BEST SELLER
 *   • Cold Coffee XL         (₹79)  — BEST SELLER
 *   Original total: ₹313 → Combo price shown: ₹199
 *
 * @param {Function} onAdd — the existing handleAdd(item, delta)
 */
export default function PromoCombo({ onAdd }) {
  const [added, setAdded] = useState(false);

  const handleComboAdd = () => {
    const comboIds = ["szechwan-chicken-pizza", "chicken-leg", "cold-coffee-xl"];
    comboIds.forEach((id) => {
      const item = menuItems.find((m) => m.id === id);
      if (item) onAdd(item, 1);
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="promo-combo">
      <div className="promo-combo__badge">⭐ BEST SELLER COMBO</div>

      <div className="promo-combo__content">
        <div className="promo-combo__text">
          <h3 className="promo-combo__title">Amta Special Fireplace Combo</h3>
          <p className="promo-combo__desc">
            All 3 best sellers in one order: 1× Szechwan Chicken Pizza + 1×
            Crispy Chicken Leg + 1× Cold Coffee XL with Chocolate &amp; Ice Cream.
          </p>
        </div>

        <div className="promo-combo__action">
          <div className="promo-combo__pricing">
            <span className="promo-combo__price">₹199</span>
            <span className="promo-combo__price-old">₹313</span>
            <span className="promo-combo__save">Save 36%</span>
          </div>
          <button
            className={`promo-combo__btn ${added ? "promo-combo__btn--added" : ""}`}
            onClick={handleComboAdd}
          >
            {added ? "✓ Added to Cart!" : "Quick Add Combo"}
          </button>
        </div>
      </div>
    </div>
  );
}
