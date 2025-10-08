// src/components/Layout/Layout.tsx (повністю на styled-components)
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { AnimatedBackground } from "../AnimatedBackground/AnimatedBackground";
import {
  FaShopify,
  FaUser,
  FaTrophy,
  FaSignOutAlt,
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa"; // Іконки для футера
import { Marquee } from "../UI/Marquee";
// --- Styled Components ---

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: rgba(1, 22, 56, 0.5);
  backdrop-filter: blur(10px);
  padding: 10px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid ${({ theme }) => theme.colors.surface};
`;

const NavContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const NavItem = styled(NavLink)`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.secondary};
  background-color: transparent;
  border: 1px solid transparent;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.surface};
  }

  &.active {
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 10px ${({ theme }) => theme.colors.primary}80;
  }
`;
const NavButton = styled.button`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.secondary};
  background-color: transparent;
  border: 1px solid transparent;
  cursor: pointer; // Додаємо курсор
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.surface};
  }
`;

const LogoutButton = styled(NavButton)``;

const Logo = styled(NavLink)`
  font-family: "Fredoka One", cursive;
  font-size: 24px;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
`;

const Main = styled.main`
  flex-grow: 1;
  max-width: 100%; /* <-- ЗМІНЕНО: тепер на всю ширину */
  width: 100%;
  padding: 0; /* <-- ЗМІНЕНО: падінги будуть всередині колонок */
  display: flex; /* <-- ДОДАНО */
`;
// const LogoutButton = styled(NavItem).attrs({ as: "a" })``;
const Footer = styled.footer`
  padding: 20px 40px;
  display: flex;
  justify-content: center; /* Розміщуємо іконки справа */
  align-items: center;
  border-top: 1px solid ${({ theme }) => theme.colors.surface};
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 20px;
  a {
    color: ${({ theme }) => theme.colors.secondary};
    font-size: 22px;
    transition: color 0.2s;
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;
export const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const showMarquee = location.pathname === "/home";

  const handleLogout = () => {
    logout();
    navigate("/");
  };
  return (
    <AppContainer>
      <AnimatedBackground />
      <Header>
        <Logo to="/home">Coffee Hub</Logo>
        {user && (
          <NavContainer>
            <NavItem to="/shop">
              <FaShopify />
            </NavItem>
            <NavItem to="/achievements">
              <FaTrophy />
            </NavItem>
            <NavItem to="/profile">
              <FaUser />
            </NavItem>
            <LogoutButton onClick={handleLogout}>
              <FaSignOutAlt />
            </LogoutButton>
          </NavContainer>
        )}
      </Header>
      {showMarquee && (
        <Marquee text='Кажи на касі промокод "хелуїн" та отримуй безкоштовно гарбузовий лате!! Лише сьогодні 08.10' />
      )}

      <Main>
        {/* <-- ДОДАЙ ЦЕЙ РЯДОК */}
        <Outlet />
      </Main>
      <Footer>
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
      </Footer>
    </AppContainer>
  );
};
