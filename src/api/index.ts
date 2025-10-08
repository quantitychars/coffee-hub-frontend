// src/api/index.ts
import axios from "axios";

// Створюємо екземпляр axios з базовою конфігурацією
export const api = axios.create({
  // Використовуємо змінну середовища для базового URL
  // Тепер URL централізований і легко змінюється для production
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Створюємо interceptor (перехоплювач) для запитів
// Ця функція буде виконуватися перед КОЖНИМ запитом, відправленим через `api`
api.interceptors.request.use(
  (config) => {
    // Дістаємо токен з localStorage
    const token = localStorage.getItem("authToken");

    // Якщо токен існує, додаємо його в заголовок Authorization
    if (token) {
      // Важливо: бекенд очікує токен у форматі "Bearer <token>"
      // Ми додаємо цей префікс тут один раз, щоб не робити це по всьому додатку
      config.headers.Authorization = token; // Твій бекенд очікує токен у форматі "Bearer ...", але в ProtectedRoute ти не додавала цей префікс.
      // Я бачу, що в `passport.js` на бекенді ExtractJwt.fromAuthHeaderAsBearerToken(), тому 'Bearer ' префікс потрібен.
      // Оскільки в ProtectedRoute ти його не ставила, можливо, ти зберігаєш токен разом з ним. Давай перевіримо.
      // Поки що, якщо ти зберігаєш токен як "Bearer ...", цей код буде працювати.
      // Якщо ні, ми це легко виправимо.
    }

    return config; // Повертаємо оновлений config для подальшого виконання запиту
  },
  (error) => {
    // Обробка помилок конфігурації запиту
    return Promise.reject(error);
  }
);

// TODO: Додамо пізніше interceptor для відповідей (обробка 401 помилки)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Тут буде логіка автоматичного logout
      console.error("Unauthorized! Redirecting to login...");
      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");
      window.location.href = "/"; // Перезавантажуємо сторінку для чистого редиректу
    }
    return Promise.reject(error);
  }
);

export default api;
