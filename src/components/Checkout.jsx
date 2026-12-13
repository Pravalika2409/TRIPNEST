import { useState } from "react";
import { money, totals } from "../utils.js";

export default function Checkout({ cart, user, onBack, onConfirm }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, date: "" });
  const [error, setError] = useState("");
  const now = new Date();
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please enter your name.");
    onConfirm(form);
  };

  return (
    <form className="box narrow" onSubmit={submit}>
      <h2>Traveller details</h2>
      <label>Name<input name="name" value={form.name} onChange={update} required /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={update} required /></label>
      <label>Trip start date<input name="date" type="date" min={today} value={form.date} onChange={update} required /></label>
      {error && <p role="alert">{error}</p>}
      <p><strong>Total (with sample tax): {money(totals(cart).total)}</strong></p>
      <p><small>Demo project: no payment is taken.</small></p>
      <button type="submit">Confirm demo booking</button>
      <button type="button" className="link" onClick={onBack}>Back to trip</button>
    </form>
  );
}
