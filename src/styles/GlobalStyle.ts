// src/styles/GlobalStyle.ts
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  /* Скидаємо базові стилі браузера */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    /* Використовуємо кольори з теми! */
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    transition: background-color 0.3s ease;
    
  }
  
  /* Переконаємось, що наш root-елемент займає всю висоту */
  html, body, #root {
    min-height: 100%;
  }

  /* Стилізуємо скролбар (приємна дрібниця) */
  ::-webkit-scrollbar {
    width: 8px;
  }
  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.surface};
  }
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.button};
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.primary};
  }
`;
