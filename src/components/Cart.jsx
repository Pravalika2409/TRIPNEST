import { money, lineTotal, totals } from "../utils.js";

export default function Cart({ cart, onRemove, onCheckout }) {
  return (
    <aside className="box">
      <h2>Your trip</h2>
      {cart.length === 0 && <p>Nothing added yet.</p>}
      {cart.map((item) => (
        <div className="row" key={item.id}>
          <span>{item.name}<br /><small>{item.qty.map((q, i) => `${q}: ${item.counts[i]}`).join(", ")}</small></span>
          <span>{money(lineTotal(item))}<br /><button className="link" onClick={() => onRemove(item.id)}>Remove</button></span>
        </div>
      ))}
      {cart.length > 0 && (
        <>
          <p><strong>Subtotal: {money(totals(cart).subtotal)}</strong></p>
          <button onClick={onCheckout}>Checkout</button>
        </>
      )}
    </aside>
  );
}
