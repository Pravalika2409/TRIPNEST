// DEMO LOGIN ONLY. Real apps check passwords on a server.
import { load, save } from "./storage.js";

const hash = async (text) => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
};

export async function signUp(name, email, password) {
  const key = email.trim().toLowerCase();
  const users = load("tn_users", []);
  if (users.some((u) => u.email === key)) throw new Error("This email already has an account.");
  const user = { name: name.trim(), email: key };
  save("tn_users", [...users, { ...user, password: await hash(key + password) }]);
  return user;
}

export async function logIn(email, password) {
  const key = email.trim().toLowerCase();
  const hashed = await hash(key + password);
  const found = load("tn_users", []).find((u) => u.email === key && u.password === hashed);
  if (!found) throw new Error("Wrong email or password.");
  return { name: found.name, email: found.email };
}
