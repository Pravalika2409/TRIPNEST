import { useState } from "react";
import ServiceCard from "./ServiceCard.jsx";

export default function Listing({ service, cart, onAdd }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("low");

  const results = service.items
    .filter((i) => i.place.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => (sort === "low" ? a.price - b.price : b.rating - a.rating));

  return (
    <section>
      <div className="filters">
        <input aria-label="Search by city" placeholder="Search by city" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="low">Price: low to high</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
      <div className="grid">
        {results.length === 0 && <p>No results found.</p>}
        {results.map((item) => (
          <ServiceCard key={item.id} item={item} qty={service.qty} unit={service.unit} saved={cart.find((c) => c.id === item.id)} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}
