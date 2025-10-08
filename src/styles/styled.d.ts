// src/styles/styled.d.ts
import "styled-components";
import { defaultTheme } from "./theme";

// Отримуємо тип нашої теми автоматично з об'єкта defaultTheme
type Theme = typeof defaultTheme;

// Розширюємо інтерфейс DefaultTheme з бібліотеки styled-components
// Тепер styled-components буде знати все про нашу тему
declare module "styled-components" {
  export interface DefaultTheme extends Theme {}
}
