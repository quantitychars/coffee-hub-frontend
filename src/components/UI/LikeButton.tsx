// src/components/UI/LikeButton.tsx
import { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import { FaHeart } from "react-icons/fa";

const bounce = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.4); }
`;

const Button = styled.button<{ $isLiked: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  color: ${({ theme, $isLiked }) =>
    $isLiked ? theme.colors.error : theme.colors.secondary};
  transition: color 0.2s ease-in-out;

  .icon {
    animation: ${({ $isLiked }) =>
      $isLiked
        ? css`
            ${bounce} 0.3s ease-in-out
          `
        : "none"};
  }

  &:hover {
    color: ${({ theme, $isLiked }) =>
      $isLiked ? theme.colors.error : theme.colors.primary};
  }
`;

interface LikeButtonProps {
  onClick: () => void;
  isLiked: boolean;
  likeCount: number;
}

export const LikeButton = ({
  onClick,
  isLiked,
  likeCount,
}: LikeButtonProps) => {
  // Оптимістичний стан для миттєвої реакції UI
  const [localIsLiked, setLocalIsLiked] = useState(isLiked);
  const [localLikeCount, setLocalLikeCount] = useState(likeCount);

  const handleClick = () => {
    // Оптимістично оновлюємо UI
    setLocalIsLiked(!localIsLiked);
    setLocalLikeCount(localIsLiked ? localLikeCount - 1 : localLikeCount + 1);
    // Викликаємо функцію, яка відправить запит на сервер
    onClick();
  };

  // Синхронізуємо локальний стан, якщо пропси змінилися ззовні
  useEffect(() => {
    // <-- Заміни useState на useEffect
    setLocalIsLiked(isLiked);
    setLocalLikeCount(likeCount);
  }, [isLiked, likeCount]);
  return (
    <Button onClick={handleClick} $isLiked={localIsLiked}>
      <FaHeart className="icon" />
      <span>{localLikeCount}</span>
    </Button>
  );
};
