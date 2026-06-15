import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import HeroScene from "./components/HeroScene";
import MenuCard from "./components/MenuCard";
import CartDrawer from "./components/CartDrawer";
import Header from "./components/Header";
import PromoCombo from "./components/PromoCombo";
import useScrollReveal from "./hooks/useScrollReveal";
import { restaurant, categories, menuItems, popularItems } from "./data/menu";
import "./App.css";

/* ──────────────────────────────────────────────
   useParallax — lightweight scroll-driven CSS
   custom property updater.
   ────────────────────────────────────────────── */
function useParallax() {
  const rafId = useRef(0);

  const onScroll = useCallback(() => {
    if (rafId.current) return;
    rafId.current = requestAnimationFrame(() => {
      document.documentElement.style.setProperty(
        "--scroll-y",
        String(window.scrollY)
      );
      rafId.current = 0;
    });
  }, []);

  useEffect(() => {
    const mql = window.matchMedia(
      "(max-width: 767px), (prefers-reduced-motion: reduce)"
    );
    const attach = () => {
      if (mql.matches) {
        document.documentElement.style.setProperty("--scroll-y", "0");
        window.removeEventListener("scroll", onScroll, { passive: true });
      } else {
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      }
    };
    attach();
    mql.addEventListener("change", attach);
    return () => {
      mql.removeEventListener("change", attach);
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [onScroll]);
}

/* ──────────────────────────────────────────────
   Category card metadata — icon + description
   per category for the new card-style tabs.
   ────────────────────────────────────────────── */
const categoryMeta = {
  popular:       { icon: "🔥", desc: "Our three best sellers loved by 195+ diners", tint: "rgba(232,184,109,0.12)" },
  fried:         { icon: "🍗", desc: "Crispy fried chicken — legs, wings & popcorn", tint: "rgba(217,125,84,0.10)" },
  "non-veg-pizza": { icon: "🍕", desc: "Loaded chicken pizzas with gooey mozzarella", tint: "rgba(193,67,43,0.10)" },
  "veg-pizza":   { icon: "🧀", desc: "Paneer, mushroom & corn veggie pizzas", tint: "rgba(124,154,106,0.10)" },
  coffee:        { icon: "☕", desc: "Hot & cold coffees — XL sizes available", tint: "rgba(111,78,55,0.10)" },
  burger:        { icon: "🍔", desc: "Crunchy chicken burgers in toasted buns", tint: "rgba(232,184,109,0.10)" },
  chow:          { icon: "🍜", desc: "Wok-tossed noodles — chicken, egg or veg", tint: "rgba(217,125,84,0.08)" },
  "french-fries": { icon: "🍟", desc: "Golden fries — salted or peri peri", tint: "rgba(232,184,109,0.08)" },
  momo:          { icon: "🥟", desc: "Steamed, fried & Szechwan momos", tint: "rgba(124,154,106,0.12)" },
  corn:          { icon: "🌽", desc: "Butter corn & cheesy chicken corn", tint: "rgba(232,184,109,0.10)" },
};

function ReviewCard({ t }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("translate(0, 0) scale(1)");
  const [transition, setTransition] = useState("");

  useEffect(() => {
    const hoverMql = window.matchMedia("(hover: hover)");
    const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!hoverMql.matches || motionMql.matches) {
      return;
    }

    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const cardX = rect.left + rect.width / 2;
      const cardY = rect.top + rect.height / 2;
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const dx = mouseX - cardX;
      const dy = mouseY - cardY;

      const maxOffset = 10;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const limit = 200; // trigger radius

      if (distance < limit) {
        const factor = (limit - distance) / limit;
        const offsetX = (dx / limit) * maxOffset * factor;
        const offsetY = (dy / limit) * maxOffset * factor;

        setTransition("transform 0.05s ease-out");
        setTransform(`translate(${offsetX}px, ${offsetY}px) scale(1.02)`);
      } else {
        setTransition("transform 0.2s ease-out");
        setTransform("translate(0, 0) scale(1)");
      }
    };

    const handleMouseLeave = () => {
      setTransition("transform 0.2s ease-out");
      setTransform("translate(0, 0) scale(1)");
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <figure
      ref={cardRef}
      className="review-card"
      style={{
        transform,
        transition,
      }}
    >
      <blockquote>&ldquo;{t.text}&rdquo;</blockquote>
      <figcaption>— {t.author}</figcaption>
    </figure>
  );
}

function App() {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("popular");

  /* Task 2: dish-switcher — tracks which popular item
     is selected for the hero crossfade */
  const [heroItemIdx, setHeroItemIdx] = useState(0);
  const heroItem = popularItems[heroItemIdx] || popularItems[0];

  const [aboutRef, aboutVisible] = useScrollReveal();
  const [menuRef, menuVisible] = useScrollReveal();
  const [reviewsRef, reviewsVisible] = useScrollReveal();
  const [visitRef, visitVisible] = useScrollReveal();

  useParallax();

  const handleAdd = (item, delta) => {
    setCart((prev) => {
      const current = prev[item.id]?.qty || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [item.id]: { item, qty: next } };
    });
  };

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, c) => sum + c.qty, 0),
    [cart]
  );

  const visibleItems = useMemo(() => {
    if (activeCategory === "popular") return popularItems;
    return menuItems.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="app">
      <Header cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      {/* Decorative parallax blobs */}
      <div className="parallax-blobs" aria-hidden="true">
        <div className="parallax-blob parallax-blob--1" />
        <div className="parallax-blob parallax-blob--2" />
        <div className="parallax-blob parallax-blob--3" />
      </div>

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section
        className="hero"
        style={{
          "--hero-tint": heroItem.color,
        }}
      >
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow hero__crossfade" key={`eye-${heroItem.id}`}>
              {heroItem.category === "beverages"
                ? "☕ Popular Beverage"
                : heroItem.category === "momos"
                ? "🥟 Popular Starter"
                : heroItem.category === "noodles"
                ? "🍜 Popular Noodles"
                : "⭐ Popular Pick"}{" "}
              · ₹{heroItem.price}
            </span>
            <h1 className="hero__title hero__crossfade" key={`ttl-${heroItem.id}`}>
              Slow mornings,
              <br />
              warm fires,
              <br />
              <span className="hero__title-accent">{heroItem.name}.</span>
            </h1>
            <p className="hero__sub hero__crossfade" key={`sub-${heroItem.id}`}>
              {heroItem.description}. Rated {restaurant.rating}★ by{" "}
              {restaurant.reviewCount} guests — now order online.
            </p>
            <div className="hero__actions">
              <a href="#menu" className="btn btn-primary">
                View menu
              </a>
              <a
                href={`https://wa.me/${restaurant.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Order on WhatsApp
              </a>
            </div>

            {/* ── Dish-switcher thumbnails ── */}
            <div className="hero__switcher">
              {popularItems.map((item, i) => (
                <button
                  key={item.id}
                  className={`hero__thumb ${i === heroItemIdx ? "hero__thumb--active" : ""}`}
                  style={{ "--thumb-color": item.color }}
                  onClick={() => setHeroItemIdx(i)}
                  aria-label={`Show ${item.name}`}
                >
                  <span className="hero__thumb-dot" />
                  <span className="hero__thumb-label">{item.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3D scene with CSS float + sparkles */}
          <div className="hero__scene hero__scene--float">
            <HeroScene />
            {/* Sparkle accents */}
            <span className="hero__sparkle hero__sparkle--1" aria-hidden="true">✦</span>
            <span className="hero__sparkle hero__sparkle--2" aria-hidden="true">✧</span>
            <span className="hero__sparkle hero__sparkle--3" aria-hidden="true">✦</span>
          </div>
        </div>

        <div className="hero__rating-card">
          <div className="hero__rating-number">{restaurant.rating}</div>
          <div className="hero__rating-stars">★★★★★</div>
          <div className="hero__rating-count">{restaurant.reviewCount} Google reviews</div>
        </div>
      </section>

      {/* ═══════════════════ ABOUT ═══════════════════ */}
      <section
        id="about"
        ref={aboutRef}
        className={`about scroll-reveal ${aboutVisible ? "is-visible" : ""}`}
      >
        <div className="container about__inner">
          <div className="about__leaf" aria-hidden="true">
            🌿
          </div>
          <p className="eyebrow">What people say</p>
          <h2 className="section-title">{restaurant.reviewSummary}</h2>
        </div>
      </section>

      {/* ═══════════════════ MENU ═══════════════════ */}
      <section
        id="menu"
        ref={menuRef}
        className={`menu-section scroll-reveal ${menuVisible ? "is-visible" : ""}`}
      >
        <div className="container">
          <p className="eyebrow">Order online</p>
          <h2 className="section-title">From our kitchen to your table</h2>

          <PromoCombo onAdd={handleAdd} />

          {/* Task 3: Category cards — rounded VIEW cards */}
          <div className="cat-cards">
            {categories.map((cat) => {
              const hasItems =
                cat.id === "popular"
                  ? popularItems.length > 0
                  : menuItems.some((m) => m.category === cat.id);
              if (!hasItems) return null;
              const meta = categoryMeta[cat.id] || { icon: "🍽️", desc: "Delicious options", tint: "rgba(124,154,106,0.08)" };
              const isActive = activeCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  className={`cat-card ${isActive ? "cat-card--active" : ""}`}
                  style={{ "--card-tint": meta.tint }}
                >
                  <div className="cat-card__icon">{meta.icon}</div>
                  <h4 className="cat-card__name">{cat.name}</h4>
                  <p className="cat-card__desc">{meta.desc}</p>
                  <button
                    className="cat-card__btn"
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    VIEW →
                  </button>
                </div>
              );
            })}
          </div>

          {/* Original pill tabs — hidden visually but filter state
              is shared, so clicking a card above activates the
              same filter. We keep the pills as a compact fallback. */}
          <div className="menu-tabs">
            {categories.map((cat) => {
              const hasItems =
                cat.id === "popular"
                  ? popularItems.length > 0
                  : menuItems.some((m) => m.category === cat.id);
              if (!hasItems) return null;
              return (
                <button
                  key={cat.id}
                  className={`menu-tab ${activeCategory === cat.id ? "menu-tab--active" : ""}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="menu-grid">
            {visibleItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                qty={cart[item.id]?.qty || 0}
                onAdd={handleAdd}
              />
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        id="reviews"
        ref={reviewsRef}
        className={`reviews scroll-reveal ${reviewsVisible ? "is-visible" : ""}`}
      >
        <div className="container">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>
            {restaurant.rating}★ · {restaurant.reviewCount} reviews
          </p>
          <h2 className="section-title section-title--light">In their words</h2>

          <div className="reviews-grid">
            {restaurant.testimonials.map((t, i) => (
              <ReviewCard key={i} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* VISIT / INFO */}
      <section
        id="visit"
        ref={visitRef}
        className={`visit scroll-reveal ${visitVisible ? "is-visible" : ""}`}
      >
        <div className="container visit__inner">
          <div className="visit__info">
            <p className="eyebrow">Visit us</p>
            <h2 className="section-title">{restaurant.address}</h2>
            <ul className="visit__hours">
              <li>{restaurant.hours.today}</li>
              <li>{restaurant.hours.sunday}</li>
            </ul>
            {restaurant.deliveryRadius && (
              <p className="visit__delivery">
                🛵 Free home delivery within {restaurant.deliveryRadius}
              </p>
            )}
            <div className="visit__actions">
              <a
                className="btn btn-primary"
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
              <a
                className="btn btn-outline"
                href={`https://wa.me/${restaurant.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                Call / WhatsApp
              </a>
            </div>
          </div>
          <div className="visit__map" aria-hidden="true">
            <div className="visit__map-pin">📍</div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>
            🌿 {restaurant.name} · {restaurant.priceRange}
          </span>
          <span className="site-footer__demo">Interactive demo by A-ONE Systems &amp; Technologies</span>
        </div>
      </footer>

      <button
        className="floating-cart"
        onClick={() => setCartOpen(true)}
        aria-label="Open cart"
      >
        🧺 {cartCount > 0 ? `${cartCount} item${cartCount > 1 ? "s" : ""}` : "Cart"}
      </button>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleAdd}
      />
    </div>
  );
}

export default App;
