// src/pages/AchievementsPage/AchievementsPage.tsx
import { useState, useEffect } from "react";
import styled, { css } from "styled-components";
import { type Post } from "../../types";
import api from "../../api";
import { Loader } from "../../components/Loader/Loader";
import {
  FaLock,
  FaUserFriends,
  FaRegCommentDots,
  FaPenNib,
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";

// --- Структури даних ---
interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: React.ReactElement;
  goal: number;
}

const ALL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    name: "Community Starter",
    description: "Publish your first post",
    icon: <FaPenNib />,
    goal: 1,
  },
  {
    id: 2,
    name: "Active Member",
    description: "Publish 3 posts",
    icon: <FaRegCommentDots />,
    goal: 3,
  },
  {
    id: 3,
    name: "Community Voice",
    description: "Publish 5 posts",
    icon: <FaUserFriends />,
    goal: 5,
  },
  // Можна додати ще досягнень
];

// --- Styled Components ---
const PageContainer = styled.div`
  width: 100%; // Займає всю ширину батьківського <main>
  padding: 0 20px; // Додамо бічні відступи
`;

const ContentWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto; // Центруємо ВЖЕ ВНУТРІШНІЙ блок
`;

const PageTitle = styled.h1`
  font-size: 28px;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 30px;
`;

const AchievementsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr; /* ОДИН СТОВПЧИК */
  gap: 20px;
`;

const AchievementCard = styled.div<{ $isUnlocked: boolean }>`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  padding: 20px;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 20px;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  ${({ $isUnlocked }) =>
    $isUnlocked
      ? css`
          border: 1px solid ${({ theme }) => theme.colors.primary};
          box-shadow: 0 0 15px ${({ theme }) => theme.colors.primary}40;
        `
      : css`
          opacity: 0.6;
        `}
`;

const IconWrapper = styled.div<{ $isUnlocked: boolean }>`
  font-size: 36px;
  color: ${({ theme, $isUnlocked }) =>
    $isUnlocked ? theme.colors.primary : theme.colors.secondary};
`;

const Info = styled.div``;

const Title = styled.h3`
  margin: 0 0 5px 0;
`;

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 14px;
`;

const ProgressBarContainer = styled.div`
  grid-column: 1 / -1; /* Розтягуємо на всю ширину картки */
  width: 100%;
  height: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 4px;
  overflow: hidden;
  margin-top: 10px;
`;

const ProgressBar = styled.div<{ $progress: number }>`
  width: ${({ $progress }) => $progress}%;
  height: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 4px;
  transition: width 0.5s ease-in-out;
`;

export const AchievementsPage = () => {
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const userResponse = await api.get("/customers/customer");
        const postsResponse = await api.get(
          `/comments/customer/${userResponse.data._id}`
        );
        setUserPosts(postsResponse.data);
      } catch (error) {
        console.error("Failed to fetch user posts", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserPosts();
  }, []);

  if (isLoading) return <Loader />;

  const userPostCount = userPosts.length;

  return (
    <PageContainer>
      <ContentWrapper>
        <PageTitle>Your Achievements</PageTitle>
        <Subtitle>You have published {userPostCount} posts.</Subtitle>
        <AchievementsGrid>
          {ALL_ACHIEVEMENTS.map((ach) => {
            const isUnlocked = userPostCount >= ach.goal;
            const progress = isUnlocked
              ? 100
              : Math.round((userPostCount / ach.goal) * 100);

            return (
              <AchievementCard key={ach.id} $isUnlocked={isUnlocked}>
                <IconWrapper $isUnlocked={isUnlocked}>
                  {isUnlocked ? ach.icon : <FaLock />}
                </IconWrapper>
                <Info>
                  <Title>{ach.name}</Title>
                  <Description>{ach.description}</Description>
                </Info>
                <ProgressBarContainer>
                  <ProgressBar $progress={progress} />
                </ProgressBarContainer>
              </AchievementCard>
            );
          })}
        </AchievementsGrid>
      </ContentWrapper>
    </PageContainer>
  );
};
