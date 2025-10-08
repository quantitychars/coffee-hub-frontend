// src/styles/theme.ts

// Базова тема, яка відповідає твоїй обов'язковій колірній схемі
export const defaultTheme = {
  colors: {
    // --- Обов'язкова палітра ---
    background: "#011638",
    surface: "#364156", // Колір плашок, карток, кнопок
    text: "#DFF8EB",

    // --- Акцентні та додаткові кольори, похідні від палітри ---
    primary: "#CDCDCD", // Головний акцентний колір (для фокусу, ховерів)
    secondary: "#8a94a6", // Затемнений варіант surface для другорядного тексту

    // --- Системні кольори ---
    error: "#e57373", // М'який червоний, що добре виглядає на темному фоні
    success: "#81c784", // М'який зелений

    // --- Інші ---
    white: "#FFFFFF",
    button: "#5c6bc0", // Колір скролбару та деяких кнопок
    // --- VIP Тема ---
    vipBackground: "#214E34",
    vipPrimary: "#DFF8EB", // У VIP темі текст стає акцентом
    vipSurface: "#3a5a40",
  },
};

// VIP-тема
export const vipTheme = {
  ...defaultTheme, // Успадковуємо всі кольори
  colors: {
    ...defaultTheme.colors,
    // background: defaultTheme.colors.vipBackground,
    primary: defaultTheme.colors.vipPrimary,
    surface: defaultTheme.colors.vipSurface,
    secondary: "#a3b1a2",
  },
};
