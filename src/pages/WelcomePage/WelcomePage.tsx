import { useState } from "react";
import styled, { css } from "styled-components";
import { AnimatedBackground } from "../../components/AnimatedBackground/AnimatedBackground";
import { SignUpForm } from "./SingUpForm.tsx";
import { LoginForm } from "./LoginForm";
import { StyledButton, StyledInput } from "../../components/UI/FormElements";

type AuthView = "welcome" | "login" | "signup" | "forgot";

// --- Styled Components ---

const PageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  position: relative;
  overflow: hidden; /* Важливо, щоб слова "вилітали" за межі, але не створювали скрол */
  background-color: ${({ theme }) => theme.colors.background};
`;

const TitleContainer = styled.div<{ $isAuthVisible: boolean }>`
  position: absolute;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  cursor: pointer;
  transition: opacity 0.5s ease;

  // Ховаємо логотип, коли блок авторизації видимий
  ${({ $isAuthVisible }) =>
    $isAuthVisible &&
    css`
      opacity: 0;
      pointer-events: none;
    `}
`;

const MainTitle = styled.h1`
  font-family: "Fredoka One", cursive;
  font-size: clamp(3rem, 10vw, 7rem);
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  white-space: nowrap; // Запобігаємо переносу слів

  span {
    display: inline-block;
    transition: transform 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55); // Ефект "пружини"
  }

  // Анімація при наведенні
  &:hover {
    span.coffee {
      transform: translateX(-50vw); // Вилітає вліво за екран
    }
    span.hub {
      transform: translateX(50vw); // Вилітає вправо за екран
    }
  }
`;

const AuthContainer = styled.div<{ $isVisible: boolean }>`
  position: relative; // Змінено на relative
  z-index: 5;
  transition: opacity 0.5s 0.3s ease-in-out, transform 0.5s 0.3s ease-in-out; // Додано затримку

  ${({ $isVisible }) =>
    $isVisible
      ? css`
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        `
      : css`
          opacity: 0;
          transform: translateY(30px);
          pointer-events: none;
        `}
`;

const AuthBox = styled.div`
  background: rgba(1, 22, 56, 0.6);
  backdrop-filter: blur(15px);
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.surface};
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  transition: height 0.4s ease-in-out;
`;

const View = styled.div<{ $isActive: boolean }>`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out;

  /* Змінюємо позиціонування: тепер всі View будуть в потоці, але невидимі */
  ${({ $isActive }) =>
    $isActive
      ? css`
          opacity: 1;
          transform: translateY(0);
          height: auto;
          overflow: visible;
        `
      : css`
          opacity: 0;
          transform: translateY(20px);
          height: 0;
          overflow: hidden; /* Ховаємо неактивний контент повністю */
          pointer-events: none;
        `}
`;

const Title = styled.h1`
  font-size: 32px;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.colors.text};
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 32px;
`;

const AuthLink = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  font-size: 14px;
  margin-top: 16px;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const WelcomePage = () => {
  const [isAuthVisible, setAuthVisible] = useState(false);
  const [view, setView] = useState<AuthView>("welcome");
  const handleMouseEnter = () => {
    setAuthVisible(true);
  };

  const handleMouseLeave = () => {
    setAuthVisible(false);
  };

  return (
    <PageContainer onMouseLeave={handleMouseLeave}>
      <AnimatedBackground />

      <TitleContainer
        onMouseEnter={handleMouseEnter}
        $isAuthVisible={isAuthVisible}
      >
        <MainTitle>
          <span className="coffee">Coffee</span>
          <span className="hub"> Hub</span>
        </MainTitle>
      </TitleContainer>

      <AuthContainer $isVisible={isAuthVisible}>
        <AuthBox>
          <View $isActive={view === "welcome"}>
            <Title>Заходь до нас</Title>
            <Subtitle>Your daily ritual, perfected.</Subtitle>
            <div style={{ display: "flex", gap: "16px" }}>
              <StyledButton onClick={() => setView("login")}>
                Log In
              </StyledButton>
              <StyledButton $primary onClick={() => setView("signup")}>
                Sign Up
              </StyledButton>
            </div>
          </View>

          <View $isActive={view === "login"}>
            <Title>Welcome Back</Title>
            <Subtitle>Enter your credentials to continue.</Subtitle>
            <LoginForm />
            <AuthLink onClick={() => setView("forgot")}>
              Forgot Password?
            </AuthLink>
            <AuthLink onClick={() => setView("signup")}>
              Don't have an account? Sign Up
            </AuthLink>
          </View>

          <View $isActive={view === "signup"}>
            <Title>Create Account</Title>
            <Subtitle>Join our community today.</Subtitle>
            <SignUpForm />
            <AuthLink onClick={() => setView("login")}>
              Already have an account? Log In
            </AuthLink>
          </View>

          <View $isActive={view === "forgot"}>
            <Title>Reset Password</Title>
            <Subtitle>Enter your email to receive a reset link.</Subtitle>
            <div style={{ width: "100%" }}>
              <StyledInput
                type="email"
                placeholder="Your Email"
                style={{ width: "100%", marginBottom: "16px" }}
              />
              <StyledButton
                $primary
                style={{ width: "100%" }}
                onClick={() => alert("Password reset link sent (simulation)!")}
              >
                Send Link
              </StyledButton>
            </div>
            <AuthLink onClick={() => setView("login")}>Back to Log In</AuthLink>
          </View>
        </AuthBox>
      </AuthContainer>
    </PageContainer>
  );
};
