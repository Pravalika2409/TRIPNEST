import { money, lineTotal, totals } from "../utils.js";

export default function Invoice({ booking, onNew }) {
  const { subtotal, tax, total } = totals(booking.items);
  const { name, email, date } = booking.traveller;

  return (
    <div className="box narrow">
      <p className="demo">DEMO INVOICE: sample project, not a real booking or tax invoice</p>
      <h2>TripNest booking {booking.id}</h2>
      <p>{name}<br />{email}<br />Trip start: {date}</p>
      <table>
        <thead><tr><th>Item</th><th>Details</th><th>Amount</th></tr></thead>
        <tbody>
          {booking.items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}<br /><small>{item.place}</small></td>
              <td>{item.qty.map((q, i) => `${q}: ${item.counts[i]}`).join(", ")}</td>
              <td>{money(lineTotal(item))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Subtotal: {money(subtotal)}<br />Sample tax (5%): {money(tax)}</p>
      <h3>Total: {money(total)}</h3>
      <div className="no-print">
        <button onClick={() => window.print()}>Print / Save as PDF</button>
        <button className="link" onClick={onNew}>Plan another trip</button>
      </div>
    </div>
  );
}
