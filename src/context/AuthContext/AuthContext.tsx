// src/context/AuthContext.tsx
import {
  createContext,
  useState,
  useContext,
  type ReactNode,
  useEffect,
} from "react";
import { type UserProfile as User } from "../../types";
import { useTheme } from "./ThemeContext";

// Описуємо, що буде зберігатися в нашому контексті
interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

// Створюємо контекст
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Компонент-провайдер, який буде "обгортати" наш додаток
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Стан для початкового завантаження
  const { setTheme } = useTheme();
  // Цей ефект виконується один раз при завантаженні додатку
  useEffect(() => {
    try {
      // Намагаємося завантажити токен та дані користувача з localStorage
      const storedToken = localStorage.getItem("authToken");
      const storedUser = localStorage.getItem("authUser");

      if (storedToken && storedUser) {
        // Якщо дані є, встановлюємо їх у стан
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
      if (storedToken && storedUser) {
        setToken(storedToken);
        const userObj = JSON.parse(storedUser); // Створюємо змінну userObj
        setUser(userObj);

        // --- ІНТЕГРАЦІЯ ЛОГІКИ ТЕМИ ---
        const subData = localStorage.getItem(
          `coffeeSubscription_${userObj._id}`
        );
        if (subData && JSON.parse(subData).isActive) {
          setTheme("vip"); // Встановлюємо VIP-тему, якщо є активна підписка
        } else {
          setTheme("light"); // Інакше - стандартну
        }
        // ------------------------------------
      } else {
        // Якщо користувача немає в localStorage, гарантовано ставимо світлу тему
        setTheme("light");
      }
    } catch (error) {
      console.error("Failed to load auth data from storage", error);
      // Якщо сталася помилка, чистимо сховище
      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");
    } finally {
      // В будь-якому випадку, завершуємо початкове завантаження
      setIsLoading(false);
    }
  }, [setTheme]);

  // Функція для логіну
  const login = (userData: User, tokenData: string) => {
    localStorage.setItem("authToken", tokenData);
    localStorage.setItem("authUser", JSON.stringify(userData));
    const subData = localStorage.getItem(`coffeeSubscription_${userData._id}`);
    if (subData && JSON.parse(subData).isActive) {
      setTheme("vip");
    } else {
      setTheme("light");
    }
    setToken(tokenData);
    setUser(userData);
  };

  // Функція для виходу
  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    setTheme("light");
    setToken(null);
    setUser(null);
    setTheme("light");
  };

  // Передаємо значення та функції всьому додатку
  const value = { user, token, isLoading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {/* Показуємо дочірні компоненти тільки після завершення початкового завантаження */}
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

// Наш власний хук для легкого доступу до контексту
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
