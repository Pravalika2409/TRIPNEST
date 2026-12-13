import { money, totals } from "../utils.js";

export default function MyTrips({ bookings, onView, onBack }) {
  return (
    <div className="box narrow">
      <h2>My trips</h2>
      {bookings.length === 0 && <p>No trips booked yet.</p>}
      {bookings.map((b) => (
        <div className="row" key={b.id}>
          <span>{b.id}<br /><small>Starts {b.traveller.date}, {b.items.length} item(s)</small></span>
          <span>{money(totals(b.items).total)}<br /><button className="link" onClick={() => onView(b)}>View invoice</button></span>
        </div>
      ))}
      <button className="link" onClick={onBack}>Back to browsing</button>
    </div>
  );
}
