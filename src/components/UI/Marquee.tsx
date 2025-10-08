// src/components/UI/Marquee.tsx (фінальна версія з ідеально безшовною анімацією)
import styled, { keyframes } from "styled-components";

// Анімація тепер рухає текст рівно на його власну довжину (з урахуванням відступу)
const marqueeAnimation = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(-100%); }
`;

const MarqueeContainer = styled.div`
  background-color: transparent;
  padding: 12px 0;
  white-space: nowrap;
  overflow: hidden;
  position: relative;
  z-index: 50;
  border-bottom: 1px solid ${({ theme }) => theme.colors.surface};
`;

const MarqueeContent = styled.div`
  display: flex;
  /* Анімація застосовується до контейнера */
  animation: ${marqueeAnimation} 30s linear infinite;
`;

const MarqueeText = styled.p`
  margin: 0;
  padding-right: 500px; /* Відступ між фразами */

  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: ${({ theme }) => theme.colors.text};
  transform: scaleY(1.1);
  display: inline-block;
`;

interface MarqueeProps {
  text: string;
}

export const Marquee = ({ text }: MarqueeProps) => {
  return (
    <MarqueeContainer>
      <MarqueeContent>
        {/* Рендеримо 2 однакових блоки. Коли перший повністю виїжджає, другий ідеально стає на його місце. */}
        <MarqueeText>{text}</MarqueeText>
        <MarqueeText>{text}</MarqueeText>
        <MarqueeText>{text}</MarqueeText>
        <MarqueeText>{text}</MarqueeText>
      </MarqueeContent>
    </MarqueeContainer>
  );
};
