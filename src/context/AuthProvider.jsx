import { useState } from "react";
import AuthContext from "./authContext";

const USERS_KEY = "findit_users";
const SESSION_KEY = "findit_session";

function readJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Could not read ${key}:`, error);
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save ${key}:`, error);
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null));

  // Save only safe fields in the session (never the password)
  const startSession = (account) => {
    const sessionUser = { id: account.id, name: account.name, email: account.email };
    setUser(sessionUser);
    writeJSON(SESSION_KEY, sessionUser);
  };

  const signUp = ({ name, email, password }) => {
    const users = readJSON(USERS_KEY, []);
    const cleanEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const account = {
      id: Date.now().toString(),
      name: name.trim(),
      email: cleanEmail,
      password,
    };
    writeJSON(USERS_KEY, [...users, account]);
    startSession(account);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = readJSON(USERS_KEY, []);
    const cleanEmail = email.trim().toLowerCase();
    const account = users.find((u) => u.email === cleanEmail && u.password === password);

    if (!account) {
      return { ok: false, error: "Incorrect email or password." };
    }
    startSession(account);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;