import { useState } from "react";

export type User = { id: number };

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  return {
    user,
    login: () => setUser({ id: 1 }),
    logout: () => setUser(null),
  };
}
