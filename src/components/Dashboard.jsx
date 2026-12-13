import { useEffect, useState } from "react";
import { services } from "../data/services.js";
import { load, save } from "../storage.js";
import Listing from "./Listing.jsx";
import Cart from "./Cart.jsx";
import Checkout from "./Checkout.jsx";
import Invoice from "./Invoice.jsx";
import MyTrips from "./MyTrips.jsx";

export default function Dashboard({ user, onLogout }) {
  const cartKey = "tn_cart_" + user.email;
  const tripsKey = "tn_trips_" + user.email;
  const [tab, setTab] = useState("flights");
  const [step, setStep] = useState("browse"); // browse, checkout, invoice, trips
  const [cart, setCart] = useState(() => load(cartKey, []));
  const [bookings, setBookings] = useState(() => load(tripsKey, []));
  const [current, setCurrent] = useState(null);

  // Save whenever the cart or bookings change.
  useEffect(() => save(cartKey, cart), [cartKey, cart]);
  useEffect(() => save(tripsKey, bookings), [tripsKey, bookings]);

  const addToCart = (item) =>
    setCart((old) =>
      old.some((i) => i.id === item.id) ? old.map((i) => (i.id === item.id ? item : i)) : [...old, item]
    );
  const removeFromCart = (id) => setCart((old) => old.filter((i) => i.id !== id));
  const view = (booking) => { setCurrent(booking); setStep("invoice"); };

  const confirm = (traveller) => {
    const booking = { id: "DEMO-" + Date.now(), traveller, items: cart };
    setBookings((old) => [booking, ...old]);
    setCart([]);
    view(booking);
  };

  return (
    <>
      <div className="userbar no-print">
        <span>Hi, {user.name}</span>
        <button className="link" onClick={() => setStep("trips")}>My trips ({bookings.length})</button>
        <button className="link" onClick={onLogout}>Log out</button>
      </div>
      {step === "browse" && (
        <>
          <nav>
            {Object.entries(services).map(([key, s]) => (
              <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>{s.label}</button>
            ))}
          </nav>
          <div className="layout">
            <Listing key={tab} service={services[tab]} cart={cart} onAdd={addToCart} />
            <Cart cart={cart} onRemove={removeFromCart} onCheckout={() => setStep("checkout")} />
          </div>
        </>
      )}
      {step === "checkout" && <Checkout cart={cart} user={user} onBack={() => setStep("browse")} onConfirm={confirm} />}
      {step === "invoice" && <Invoice booking={current} onNew={() => setStep("browse")} />}
      {step === "trips" && <MyTrips bookings={bookings} onView={view} onBack={() => setStep("browse")} />}
    </>
  );
}
