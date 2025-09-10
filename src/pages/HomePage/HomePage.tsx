// src/pages/HomePage/HomePage.tsx

// Створимо прості стилі прямо тут для швидкості
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "#121212",
    color: "#F5F5F7",
    fontFamily: "sans-serif",
  },
  header: {
    position: "absolute",
    top: "20px",
    right: "20px",
  },
  logoutButton: {
    background: "none",
    border: "1px solid #F5F5F7",
    color: "#F5F5F7",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
} as const;

export const HomePage = () => {
  const handleLogout = () => {
    // Тут буде логіка виходу
    console.log("Logging out...");
    window.location.href = "/"; // Поки що просто перезавантажуємо на головну
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Вийти
        </button>
      </header>
      <h1>Welcome to the App!</h1>
      <p>You are successfully logged in.</p>
    </div>
  );
};
