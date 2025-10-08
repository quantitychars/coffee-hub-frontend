// src/components/ProtectedRoute/ProtectedRoute.tsx
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = () => {
  // 1. Перевіряємо, чи є токен в локальному сховищі
  const token = localStorage.getItem("authToken");

  // 2. Якщо токен є, ми "випускаємо" дочірні роути (HomePage і т.д.)
  //    Компонент <Outlet /> - це місце, куди вони будуть вставлені.
  if (token) {
    return <Outlet />;
  }

  // 3. Якщо токена немає, ми примусово перенаправляємо користувача
  //    на головну сторінку для входу.
  return <Navigate to="/" />;
};
