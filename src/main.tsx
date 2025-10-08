import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // <-- ДОДАЙ ЦЕЙ ІМПОРТ
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store";
import App from "./App.tsx";

import { ThemeProvider } from "./context/AuthContext/ThemeContext";
import { AuthProvider } from "./context/AuthContext/AuthContext.tsx";
import { GlobalStyle } from "./styles/GlobalStyle.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <BrowserRouter>
        {" "}
        {/* <-- ROUTER №1 ТУТ */}
        <ThemeProvider>
          <AuthProvider>
            <GlobalStyle />
            <App />
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ReduxProvider>
  </StrictMode>
);
