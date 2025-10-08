// src/pages/ProfilePage/ProfilePage.tsx (ФІНАЛЬНА ВЕРСІЯ)
import { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { useAppSelector } from "../../store/hooks";
import { PostCard } from "../../components/PostCard/PostCard";
import { Loader } from "../../components/Loader/Loader";
import { SubscriptionModal } from "../../components/SubscriptionModal/SubscriptionModal";
import { type Post, type UserProfile, type Subscription } from "../../types";
import { CartModal } from "../../components/CartModal/CartModal";
import api from "../../api";
import {
  StyledButton,
  StyledInput,
  StyledTextarea,
} from "../../components/UI/FormElements";
import { useTheme } from "../../context/AuthContext/ThemeContext"; // <-- ІМПОРТ ХУКА ТЕМИ
import { FaCrown, FaShoppingCart } from "react-icons/fa"; // <-- ІМПОРТ ІКОНКИ

const VipBadge = styled.div`
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: #ffd700;
  color: ${({ theme }) => theme.colors.background};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  border: 2px solid ${({ theme }) => theme.colors.surface};
  box-shadow: 0 0 10px #ffd700;
`;

const SubscriptionBanner = styled.div<{ $isActive?: boolean }>`
  background-color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.vipSurface : theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  border-radius: 12px;
  padding: 20px 25px;
  margin-bottom: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid transparent;
`;
const BannerText = styled.div`
  h3 {
    margin: 0 0 8px 0;
  }
  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

const ThemeToggle = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`;

// --- Styled Components для цієї сторінки ---
const ProfileContainer = styled.div`
  padding: 20px 0;
  margin: 0 auto;
  width: 50%;
`;

// Використовуємо наш існуючий StyledInput!
const StatusInput = styled(StyledInput)`
  padding: 8px 12px;
  font-size: 16px;
  flex-grow: 1; /* Займе весь доступний простір */
`;

// --- Нові стилі для кнопки кошика ---
const CartButton = styled.button`
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.colors.surface};
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  font-size: 24px;
  color: ${({ theme }) => theme.colors.secondary};
  transition: all 0.2s ease;
  margin-left: auto; /* Притискає кнопку до правого краю */

  &:hover {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.primary};
    transform: scale(1.1);
  }
`;
const ProfileHeader = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface};
  padding: 24px;
  border-radius: 16px;
  margin-bottom: 40px;
`;

const AvatarContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primary};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.white};
  position: relative;
  cursor: pointer;
  overflow: hidden;
  border: 3px solid ${({ theme }) => theme.colors.background};
`;

const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserName = styled.h1`
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

const UserStatus = styled.p`
  margin: 4px 0 0 0;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.secondary};
  cursor: pointer;
  transition: color 0.2s ease;
  border-bottom: 1px dashed transparent;
  &:hover {
    color: ${({ theme }) => theme.colors.text};
    border-bottom-color: ${({ theme }) => theme.colors.text};
  }
`;

const PostsTitle = styled.h2`
  font-size: 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 10px;
  color: ${({ theme }) => theme.colors.text};
`;

const Feed = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Message = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.secondary};
  margin-top: 40px;
`;
const StatusContainer = styled.div`
  margin-top: 4px;
  min-height: 50px; /* Резервуємо місце, щоб блок не стрибав по висоті */
`;

const StatusEditForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const EditActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

export const ProfilePage = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [status, setStatus] = useState("Set your status...");
  const [originalStatus, setOriginalStatus] = useState("");
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { theme, toggleTheme, setTheme } = useTheme();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const userResponse = await api.get<UserProfile>("/customers/customer");
        const currentUser = userResponse.data;
        setUser(currentUser);

        if (currentUser) {
          // Завантажуємо пости користувача
          const postsResponse = await api.get<Post[]>(
            `/comments/customer/${currentUser._id}`
          );
          setUserPosts(
            postsResponse.data.sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
            )
          );

          // Логіка для підписки і статусу (поки що з localStorage)
          const subscriptionKey = `coffeeSubscription_${currentUser._id}`;
          const subscriptionData = localStorage.getItem(subscriptionKey);
          if (subscriptionData) setSubscription(JSON.parse(subscriptionData));

          const statusKey = `userStatus_${currentUser._id}`;
          const savedStatus = localStorage.getItem(statusKey);
          if (savedStatus) setStatus(savedStatus);
        }
      } catch (error) {
        console.error("Failed to fetch profile data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      // Показуємо оптимістичне оновлення для кращого UX
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const tempAvatarUrl = reader.result as string;
        setUser((prevUser) =>
          prevUser ? { ...prevUser, avatarUrl: tempAvatarUrl } : null
        );
      };

      const response = await api.put<UserProfile>(
        "/customers/avatar",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setUser(response.data); // Оновлюємо користувача реальними даними з сервера
    } catch (err) {
      console.error("Failed to upload avatar", err);
      alert("Error uploading file.");
      // Тут можна відкотити аватар до попереднього стану, якщо потрібно
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/comments/${postId}`);
      setUserPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (error) {
      alert("Could not delete the post.");
    }
  };

  // Інші хендлери залишаються без змін
  const handleStatusSave = () => {
    if (!user) return;
    const statusKey = `userStatus_${user._id}`;
    localStorage.setItem(statusKey, status);
    setIsEditingStatus(false);
  };

  const handleStartEditStatus = () => {
    setOriginalStatus(status);
    setIsEditingStatus(true);
  };

  const handleCancelEditStatus = () => {
    setStatus(originalStatus);
    setIsEditingStatus(false);
  };
  const handlePostUpdate = (updatedPost: Post) => {
    setUserPosts((prev) =>
      prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
    );
  };
  const handleCloseModal = () => {
    setIsSubscriptionModalOpen(false);
    if (!user) return;
    const subscriptionKey = `coffeeSubscription_${user._id}`;
    const subscriptionData = localStorage.getItem(subscriptionKey);
    if (subscriptionData) {
      const sub = JSON.parse(subscriptionData);
      setSubscription(sub);
      if (sub.isActive) {
        setTheme("vip"); // Автоматично вмикаємо VIP-тему
      }
    }
  };

  if (isLoading) return <Loader />;
  if (!user) return <Message>Could not load user data.</Message>;

  return (
    <ProfileContainer>
      <ProfileHeader>
        <AvatarContainer onClick={() => fileInputRef.current?.click()}>
          {user.avatarUrl ? (
            <AvatarImage src={user.avatarUrl} alt="User Avatar" />
          ) : (
            <span>
              {user.firstName?.charAt(0)}
              {user.lastName?.charAt(0)}
            </span>
          )}
        </AvatarContainer>
        <UserInfo>
          <UserName>
            {user.firstName} {user.lastName}
          </UserName>
          <StatusContainer>
            {isEditingStatus ? (
              <StatusEditForm>
                <StyledTextarea
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  onBlur={handleStatusSave} // Зберігаємо при втраті фокусу
                />
                <EditActions>
                  <StyledButton onClick={handleCancelEditStatus}>
                    Cancel
                  </StyledButton>
                  <StyledButton $primary onClick={handleStatusSave}>
                    Save
                  </StyledButton>
                </EditActions>
              </StatusEditForm>
            ) : (
              <UserStatus onClick={handleStartEditStatus}>
                {status || "Click to set your status"}
              </UserStatus>
            )}
          </StatusContainer>
        </UserInfo>

        {/* --- НОВА ВЕРСТКА ДЛЯ КОШИКА --- */}
        {cartItems.length > 0 && (
          <CartButton onClick={() => setIsCartModalOpen(true)}>
            <FaShoppingCart />
          </CartButton>
        )}
      </ProfileHeader>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
        accept="image/png, image/jpeg"
      />
      {subscription?.isActive ? (
        <SubscriptionBanner $isActive>
          <BannerText>
            <h3>Ваша VIP-кава чекає!</h3>
            <p>
              Сьогодні о <strong>{subscription.pickupTime}</strong> приходьте за
              вашим ароматним <strong>{subscription.coffeeName}</strong>.
            </p>
          </BannerText>
        </SubscriptionBanner>
      ) : (
        <SubscriptionBanner>
          <BannerText>
            <h3>Кавова Підписка</h3>
            <p>Отримайте VIP-статус та насолоджуйтесь кавою без черги!</p>
          </BannerText>
          <StyledButton
            $primary
            onClick={() => setIsSubscriptionModalOpen(true)}
          >
            Підписатись
          </StyledButton>
        </SubscriptionBanner>
      )}
      {isSubscriptionModalOpen && user && (
        <SubscriptionModal userId={user._id} onClose={handleCloseModal} />
      )}
      {isCartModalOpen && (
        <CartModal onClose={() => setIsCartModalOpen(false)} />
      )}
      <PostsTitle>My Posts</PostsTitle>
      <Feed>
        {userPosts.length > 0 ? (
          userPosts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              onUpdate={handlePostUpdate} // <-- Ця функція вже є
              onDelete={() => handleDeletePost(post._id)} // <-- Ця функція вже є
              currentUserId={user._id} // <-- Передаємо ID поточного користувача
            />
          ))
        ) : (
          <Message>You haven't posted anything yet.</Message>
        )}
      </Feed>
    </ProfileContainer>
  );
};
