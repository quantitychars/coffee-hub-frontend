// src/pages/HomePage/EventQuiz.tsx
import { useState } from "react";
import styled from "styled-components";

const QuizContainer = styled.div`
  background: linear-gradient(145deg, #4a4e69, #2a2d40);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: 1px solid ${({ theme }) => theme.colors.surface};
`;
const Title = styled.h2`
  font-family: "Fredoka One", cursive;
  font-size: 26px;
  color: #f3cf96ff;
  text-align: center;
  margin: 0;
  text-shadow: 0 0 10px #fca31180;
`;
const Description = styled.p`
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  line-height: 1.5;
  margin: 0 0 10px 0;
  font-size: 15px;
`;
const OptionButton = styled.button`
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.surface};
  padding: 12px;
  border-radius: 8px;
  width: 100%;
  cursor: pointer;
  text-align: left;
  font-size: 16px;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
  margin-bottom: 10px;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;
const ResultBar = styled.div<{ $percentage: number }>`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: ${({ $percentage }) => $percentage}%;
  background-color: #fca31140;
  transition: width 0.5s ease-in-out;
  z-index: 1;
`;
const OptionText = styled.span`
  position: relative;
  z-index: 2;
`;

export const EventQuiz = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const results = { yes: 73, no: 27 };

  return (
    <QuizContainer>
      <Title> Halloween Party! </Title>
      <Description>
        Dare to join our spooky night of mystery and coffee magic?
      </Description>
      <div>
        <OptionButton onClick={() => setSelected("yes")}>
          {selected && <ResultBar $percentage={results.yes} />}
          <OptionText>
            Так, буду! ({selected ? `${results.yes}%` : "..."})
          </OptionText>
        </OptionButton>
        <OptionButton onClick={() => setSelected("no")}>
          {selected && <ResultBar $percentage={results.no} />}
          <OptionText>
            Ні, цього разу пропущу ({selected ? `${results.no}%` : "..."})
          </OptionText>
        </OptionButton>
      </div>
    </QuizContainer>
  );
};
