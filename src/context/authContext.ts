import { createContext } from "react";
import type { ReactNode } from "react";

export type Role = "admin" | "editor" | "viewer";

export interface User {
  name: string;
  role: Role;
}

export interface AuthContextType {
  user: User | null;
  login: (name: string, role: Role) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export interface AuthProviderProps {
  children: ReactNode;
}