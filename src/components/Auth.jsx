import { useState } from "react";
import { signUp, logIn } from "../auth.js";

export default function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (isSignup && !form.name.trim()) return setError("Please enter your name.");
    try {
      const user = isSignup
        ? await signUp(form.name, form.email, form.password)
        : await logIn(form.email, form.password);
      onLogin(user);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="box narrow" onSubmit={submit}>
      <h2>{isSignup ? "Sign up" : "Log in"}</h2>
      {isSignup && <label>Name<input name="name" value={form.name} onChange={update} required /></label>}
      <label>Email<input name="email" type="email" value={form.email} onChange={update} required /></label>
      <label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={update} required /></label>
      {error && <p role="alert" className="demo">{error}</p>}
      <button type="submit">{isSignup ? "Create account" : "Log in"}</button>
      <button type="button" className="link" onClick={() => { setIsSignup(!isSignup); setError(""); }}>
        {isSignup ? "Have an account? Log in" : "New here? Sign up"}
      </button>
      <p><small>Demo login saved in this browser only. Do not use a real password.</small></p>
    </form>
  );
}
