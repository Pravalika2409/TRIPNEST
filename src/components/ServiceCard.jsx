import { useState } from "react";
import { money, lineTotal } from "../utils.js";

export default function ServiceCard({ item, qty, unit, saved, onAdd }) {
  // Start from the saved quantities if this item is already in the trip.
  const [counts, setCounts] = useState(saved ? saved.counts : qty.map(() => 1));
  const change = (index, value) => {
    const n = Math.min(30, Math.max(1, Math.floor(Number(value)) || 1));
    setCounts(counts.map((c, i) => (i === index ? n : c)));
  };

  return (
    <article className="box">
      <h3>{item.name}</h3>
      <p>{item.place} · ★ {item.rating}</p>
      <p>{item.info}</p>
      <p><strong>{money(item.price)}</strong> {unit}</p>
      {qty.map((label, i) => (
        <label key={label}>
          {label}
          <input type="number" min="1" max="30" value={counts[i]} onChange={(e) => change(i, e.target.value)} />
        </label>
      ))}
      <p className="total">Total: {money(lineTotal({ ...item, counts }))}</p>
      <button onClick={() => onAdd({ ...item, qty, counts })}>{saved ? "Update trip" : "Add to trip"}</button>
    </article>
  );
}
