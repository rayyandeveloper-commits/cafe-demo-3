import { useState } from "react";
import { restaurant } from "../data/menu";

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty }) {
  const [orderType, setOrderType] = useState("delivery");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const items = Object.values(cart).filter((c) => c.qty > 0);
  const total = items.reduce((sum, c) => sum + c.qty * c.item.price, 0);

  const buildWhatsAppMessage = () => {
    const lines = [];
    lines.push(`*New Order — ${restaurant.name}*`);
    lines.push("");
    items.forEach((c) => {
      lines.push(`• ${c.item.name} x${c.qty} — ₹${c.item.price * c.qty}`);
    });
    lines.push("");
    lines.push(`*Total: ₹${total}*`);
    lines.push(`Order type: ${orderType === "delivery" ? "Delivery" : "Takeaway"}`);
    if (name) lines.push(`Name: ${name}`);
    if (phone) lines.push(`Phone: ${phone}`);
    if (orderType === "delivery" && address) lines.push(`Address: ${address}`);
    if (notes) lines.push(`Notes: ${notes}`);
    return lines.join("\n");
  };

  const handleCheckout = () => {
    const message = encodeURIComponent(buildWhatsAppMessage());
    window.open(`https://wa.me/${restaurant.whatsapp}?text=${message}`, "_blank");
  };

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "cart-overlay--open" : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`cart-drawer ${isOpen ? "cart-drawer--open" : ""}`}
        aria-label="Your order"
      >
        <div className="cart-drawer__header">
          <h2>Your order</h2>
          <button className="cart-drawer__close" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <p>Your cart is empty.</p>
            <p className="cart-drawer__empty-sub">
              Add a few favourites from the menu — the Chocolate Cold Coffee is a good place
              to start.
            </p>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {items.map((c) => (
                <div className="cart-line" key={c.item.id}>
                  <div className="cart-line__info">
                    <span className="cart-line__name">{c.item.name}</span>
                    <span className="cart-line__price">₹{c.item.price} each</span>
                  </div>
                  <div className="cart-line__qty">
                    <button onClick={() => onUpdateQty(c.item, -1)} aria-label="Decrease">
                      −
                    </button>
                    <span>{c.qty}</span>
                    <button onClick={() => onUpdateQty(c.item, 1)} aria-label="Increase">
                      +
                    </button>
                  </div>
                  <span className="cart-line__total">₹{c.item.price * c.qty}</span>
                </div>
              ))}
            </div>

            <div className="cart-drawer__total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <div className="cart-drawer__form">
              <div className="order-type-toggle">
                <button
                  className={orderType === "delivery" ? "active" : ""}
                  onClick={() => setOrderType("delivery")}
                >
                  Delivery
                </button>
                <button
                  className={orderType === "takeaway" ? "active" : ""}
                  onClick={() => setOrderType("takeaway")}
                >
                  Takeaway
                </button>
              </div>

              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              {orderType === "delivery" && (
                <textarea
                  placeholder="Delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                />
              )}
              <textarea
                placeholder="Notes (spice level, allergies, etc.)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
              />
            </div>

            <button className="btn btn-primary cart-drawer__checkout" onClick={handleCheckout}>
              Place order on WhatsApp
            </button>
            <p className="cart-drawer__note">
              You'll confirm the order details directly with {restaurant.name} on WhatsApp.
            </p>
          </>
        )}
      </aside>
    </>
  );
}
