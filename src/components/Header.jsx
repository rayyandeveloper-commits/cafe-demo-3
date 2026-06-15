import { useState, useEffect } from "react";
import { restaurant } from "../data/menu";

export default function Header({ cartCount, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initial check
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="container site-header__inner">
        <div className="site-header__brand">
          <span className="site-header__mark">🌿</span>
          <span className="site-header__name">Nature's Cafe</span>
          {restaurant.halal && (
            <span className="site-header__halal">☪ 100% Halal</span>
          )}
        </div>

        <nav className="site-header__nav">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#reviews">Reviews</a>
          <a href="#visit">Visit</a>
        </nav>

        <div className="site-header__actions">
          <a
            className="site-header__call"
            href={`https://wa.me/${restaurant.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            {restaurant.whatsappDisplay}
          </a>
          <button className="cart-button" onClick={onCartClick} aria-label="Open cart">
            <span className="cart-button__icon">🧺</span>
            {cartCount > 0 && <span className="cart-button__count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
