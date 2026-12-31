import { createContext, useContext, useState, type ReactNode } from "react";

type User = { name: string; email: string; isAdmin?: boolean };
const key = "grocery.demoUser";
const SessionContext = createContext<{
  user: User | null;
  setUser: (user: User | null) => void;
} | null>(null);

function readSession(): User | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (typeof data?.name === "string" && typeof data.email === "string") {
      return { name: data.name, email: data.email };
    }
  } catch {
    // Ignore malformed or unavailable storage.
  }
  return null;
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, updateUser] = useState(readSession);
  function setUser(next: User | null) {
    updateUser(next);
    try {
      if (next) sessionStorage.setItem(key, JSON.stringify(next));
      else sessionStorage.removeItem(key);
    } catch {
      // Keep the demo session in memory when storage is blocked.
    }
  }
  return (
    <SessionContext.Provider value={{ user, setUser }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw new Error("Missing SessionProvider");
  return session;
}
