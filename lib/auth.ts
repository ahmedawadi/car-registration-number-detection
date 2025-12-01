import axios from "axios";

export interface AuthUser {
  email: string;
  password: string;
  name?: string;
}

const STORAGE_KEY = "cardetect_user";

export const authService = {
  login: async (email: string, password: string): Promise<boolean> => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/login`, {
        email,
        password,
      });

      localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, password }));
      return true;
    } catch {
      return false;
    }
  },

  signup: async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/create-account`,
        {
          email,
          password,
        }
      );

      localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, password }));
      return true;
    } catch {
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
  },

  isAuthenticated: (): boolean => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_KEY) !== null;
  },

  getUser: (): AuthUser | null => {
    if (typeof window === "undefined") return null;
    const user = localStorage.getItem(STORAGE_KEY);
    return user ? JSON.parse(user) : null;
  },
};
