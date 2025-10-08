// src/pages/HomePage/FeedbackCard.tsx
import styled from "styled-components";
import { StyledButton, StyledInput } from "../../components/UI/FormElements";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

const CardContainer = styled.div`
  background-color: transparent;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  border: 1px solid ${({ theme }) => theme.colors.surface};
`;
const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;
const Title = styled.h3`
  font-size: 16px;
  margin: 0;
  color: ${({ theme }) => theme.colors.secondary};
  max-width: 60%;
`;
const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  a {
    color: ${({ theme }) => theme.colors.secondary};
    font-size: 20px;
    transition: color 0.2s;
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const FeedbackCard = () => {
  return (
    <CardContainer>
      <Header>
        <Title>
          Хочеш провести свій івент у нас? Зв'яжись з нами в соцмережах
        </Title>
        <SocialLinks>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter />
          </a>
        </SocialLinks>
      </Header>
    </CardContainer>
  );
};
