import styled, { css } from "styled-components";

interface ButtonProps {
  $primary?: boolean;
}

export const StyledButton = styled.button<ButtonProps>`
  border: 1px solid transparent;
  border-radius: 8px; /* Більш строгий, "професійний" вигляд */
  padding: 10px 20px;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Основна кнопка (раніше була primary, тепер вона "акцентна") */
  ${({ $primary, theme }) =>
    $primary &&
    css`
      background-color: ${theme.colors.primary};
      color: ${theme.colors.background}; /* Темний текст на світлому фоні */
      border: 1px solid ${theme.colors.background};
    `}
`;

interface InputProps {
  $hasError?: boolean;
}

export const StyledInput = styled.input<InputProps>`
  background-color: rgba(0, 0, 0, 0.2);
  border: 1px solid
    ${({ theme, $hasError }) =>
      $hasError ? theme.colors.error : theme.colors.surface};
  padding: 12px;
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 16px;
  outline: none;
  transition: all 0.2s ease-in-out;
  width: 100%;

  &::placeholder {
    color: ${({ theme }) => theme.colors.secondary};
  }

  &:focus {
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.error : theme.colors.primary};
    box-shadow: 0 0 0 3px
      ${({ theme, $hasError }) =>
        $hasError ? theme.colors.error + "40" : theme.colors.primary + "40"};
  }
`;

// --- STYLED ERROR MESSAGE ---
export const StyledErrorMessage = styled.div`
  color: ${({ theme }) => theme.colors.error};
  font-size: 14px;
  padding-left: 5px;
  min-height: 20px; /* Резервуємо місце, щоб форма не "стрибала" */
`;

// --- STYLED TEXTAREA ---
export const StyledTextarea = styled.textarea`
  width: 100%;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  font-size: 16px;
  resize: none;
  min-height: 60px;
  outline: none;
  padding: 10px;
  border-bottom: 2px solid ${({ theme }) => theme.colors.button};
  transition: border-color 0.3s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.secondary};
  }

  &:focus {
    border-bottom-color: ${({ theme }) => theme.colors.primary};
  }
`;
