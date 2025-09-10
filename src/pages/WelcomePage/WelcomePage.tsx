import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AnimatedBackground } from "../../components/AnimatedBackground/AnimatedBackground";
import styles from "./WelcomePage.module.css";

// Тип для нашого стану
type AuthView = "welcome" | "login" | "signup";

export const WelcomePage = () => {
  const [view, setView] = useState<AuthView>("welcome");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  // Функція для обробки даних з форми (поки що пуста)
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await axios.post(
        "http://localhost:4000/api/customers/login",
        {
          loginOrEmail: data.loginOrEmail,
          password: data.password,
        }
      );

      const { token } = response.data;
      if (token) {
        localStorage.setItem("authToken", token);
        navigate("/home");
      } else {
        throw new Error("Token not found in response");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.password ||
          err.response?.data?.loginOrEmail ||
          "Invalid credentials or server error."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      await axios.post("http://localhost:4000/api/customers", {
        firstName: data.firstName,
        lastName: data.lastName,
        login: data.login,
        email: data.email,
        password: data.password,
      });

      // Після успішної реєстрації, пропонуємо користувачу залогінитись
      alert("Registration successful! Please log in.");
      setView("login"); // Автоматично перемикаємо на форму логіну
    } catch (err: any) {
      const errorData = err.response?.data;
      if (errorData && typeof errorData === "object") {
        // Витягуємо перше повідомлення про помилку з об'єкта
        const errorMessage = Object.values(errorData)[0];
        setError(String(errorMessage));
      } else {
        setError("Registration failed. Please try again.");
      }
      console.error("Sign up failed:", errorData);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <AnimatedBackground />

      {/* --- HEADER --- */}
      {/* Додаємо клас 'active', коли ми не на головному екрані */}
      <header
        className={`${styles.header} ${
          view !== "welcome" ? styles.active : ""
        }`}
      >
        <div className={styles.logo}>Coffee Hub</div>
        <div className={styles.navButtons}>
          {view === "login" && (
            <button
              onClick={() => setView("signup")}
              className={styles.navButton}
            >
              Sign Up
            </button>
          )}
          {view === "signup" && (
            <button
              onClick={() => setView("login")}
              className={styles.navButton}
            >
              Log In
            </button>
          )}
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className={styles.mainContent}>
        {/* --- Welcome View --- */}
        <div
          className={`${styles.welcomeView} ${
            view !== "welcome" ? styles.hidden : ""
          }`}
        >
          <h1 className={styles.title}>Coffee Hub</h1>
          <p className={styles.subtitle}>Your daily ritual, perfected.</p>
          <div className={styles.buttonContainer}>
            <button
              onClick={() => setView("login")}
              className={styles.authButton}
            >
              Log In
            </button>
            <button
              onClick={() => setView("signup")}
              className={styles.authButton}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* --- Login Form --- */}
        <form
          onSubmit={handleLogin}
          className={`${styles.authForm} ${
            view === "login" ? styles.visible : ""
          }`}
        >
          <h2>Welcome Back</h2>
          <input
            type="text"
            name="loginOrEmail"
            placeholder="Login or Email"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
          />
          <button type="submit">Log In</button>
        </form>

        {/* --- Sign Up Form --- */}
        <form
          onSubmit={handleSignUp}
          className={`${styles.authForm} ${
            view === "signup" ? styles.visible : ""
          }`}
        >
          <h2>Create Account</h2>
          <input type="text" placeholder="First Name" required />
          <input type="text" placeholder="Last Name" required />
          <input type="text" placeholder="Login" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Sign Up</button>
        </form>
      </main>
    </div>
  );
};
