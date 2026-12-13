import { useState } from "react";
import { load, save } from "./storage.js";
import Auth from "./components/Auth.jsx";
import Dashboard from "./components/Dashboard.jsx";

export default function App() {
  const [user, setUser] = useState(() => load("tn_session", null));
  const changeUser = (next) => { save("tn_session", next); setUser(next); };

  return (
    <>
      <header>
        <h1>TripNest</h1>
        <p>Flights, stays, cabs and guides in one trip</p>
      </header>
      <main>
        {user ? (
          // key gives each user a fresh dashboard with their own saved data
          <Dashboard key={user.email} user={user} onLogout={() => changeUser(null)} />
        ) : (
          <Auth onLogin={changeUser} />
        )}
      </main>
    </>
  );
}
