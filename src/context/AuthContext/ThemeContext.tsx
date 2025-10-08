// src/context/ThemeContext.tsx
import {
  createContext,
  useState,
  useContext,
  type ReactNode,
  useMemo,
} from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { defaultTheme, vipTheme } from "../../styles/theme.ts";

type ThemeType = "light" | "vip";

interface ThemeContextValue {
  theme: ThemeType;
  toggleTheme: () => void;
  setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeType>("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "vip" : "light"));
  };

  const currentStyledTheme = theme === "vip" ? vipTheme : defaultTheme;

  const value = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={currentStyledTheme}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
