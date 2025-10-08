// src/components/PostCard/PostCard.tsx (новий дизайн)
import { useState, useMemo } from "react";
import styled from "styled-components";
import { type Post } from "../../types";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { FaEdit, FaTrash, FaTimes } from "react-icons/fa";
import api from "../../api";
import { LikeButton } from "../UI/LikeButton";
import { StyledButton, StyledTextarea } from "../UI/FormElements";

// --- Styled Components ---
const Card = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: 20px;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid transparent;
  transition: all 0.2s ease-in-out;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const Author = styled.strong`
  font-size: 16px;
`;

const Controls = styled.div`
  display: flex;
  gap: 12px;
  & > button {
    background: none;
    border: none;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.secondary};
    font-size: 16px;
    transition: color 0.2s ease;
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const Content = styled.p`
  margin: 0 0 16px 0;
  line-height: 1.6;
  white-space: pre-wrap;
`;

const Actions = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.background};
  padding-top: 12px;
  display: flex;
  gap: 16px;
`;
const EditForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
`;

const EditActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

const PostImageContainer = styled.div`
  position: relative;
  margin-bottom: 16px;
`;

const PostImage = styled.img`
  width: 100%;
  max-height: 400px;
  border-radius: 8px;
  object-fit: cover;
`;

const RemoveImageButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(255, 77, 77, 0.8);
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid ${({ theme }) => theme.colors.background};
  padding-top: 12px;
`;

const EditedLabel = styled.span`
  font-size: 12px;
  font-style: italic;
  color: ${({ theme }) => theme.colors.secondary};
`;

// --- Props ---
interface PostCardProps {
  post: Post;
  onUpdate: (updatedPost: Post) => void;
  onDelete: (postId: string) => void;
  currentUserId?: string;
}

export const PostCard = ({
  post,
  onUpdate,
  onDelete,
  currentUserId,
}: PostCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState(post);
  const [editedContent, setEditedContent] = useState(post.content);
  const [isImageRemoved, setIsImageRemoved] = useState(false);

  const isOwner = currentUserId === post.customer._id;

  const isEdited = useMemo(() => {
    // Перевіряємо, чи відрізняються дати створення та оновлення більше ніж на 10 секунд
    const createdAt = new Date(post.createdAt).getTime();
    const updatedAt = new Date(post.updatedAt).getTime();
    return updatedAt - createdAt > 10000;
  }, [post.createdAt, post.updatedAt]);

  const handleToggleLike = async () => {
    // --- ОПТИМІСТИЧНЕ ОНОВЛЕННЯ ЛАЙКІВ ---
    const isLiked = currentUserId
      ? currentPost.likes.includes(currentUserId)
      : false;

    // 1. Оновлюємо UI миттєво
    setCurrentPost((prevPost) => ({
      ...prevPost,
      likes: isLiked
        ? prevPost.likes.filter((id) => id !== currentUserId)
        : [...prevPost.likes, currentUserId!],
    }));

    // 2. Відправляємо запит на сервер
    try {
      const response = await api.put<Post>(
        `/comments/${currentPost._id}/togglelike`
      );
      // 3. Синхронізуємо стан з реальною відповіддю сервера
      setCurrentPost(response.data);
    } catch (err) {
      console.error("Failed to toggle like", err);
      // 4. У разі помилки, відкочуємо зміни (повертаємо початковий стан)
      setCurrentPost(post);
    }
  };

  const handleSaveEdit = async () => {
    // Створюємо об'єкт з даними для відправки
    const updateData: { content: string; imageUrl?: string | null } = {
      content: editedContent,
    };

    if (isImageRemoved) {
      updateData.imageUrl = null; // Сигнал для бекенду, що треба видалити URL
    }

    try {
      const response = await api.put<Post>(`/comments/${post._id}`, updateData);
      onUpdate(response.data);

      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update post", err);
      alert("Could not update the post.");
    }
  };

  const handleCancelEdit = () => {
    setEditedContent(post.content);
    setIsImageRemoved(false);
    setIsEditing(false);
  };

  return (
    <Card>
      <Header>
        <Author>
          {post.customer
            ? `${post.customer.firstName} ${post.customer.lastName}`
            : "Anonymous"}
        </Author>
        {isOwner && !isEditing && (
          <Controls>
            <button onClick={() => setIsEditing(true)}>
              <FaEdit />
            </button>
            <button onClick={() => onDelete(post._id)}>
              <FaTrash />
            </button>
          </Controls>
        )}
      </Header>

      {isEditing ? (
        <EditForm>
          {post.imageUrl && !isImageRemoved && (
            <PostImageContainer>
              <PostImage src={post.imageUrl} alt="Post content" />
              <RemoveImageButton onClick={() => setIsImageRemoved(true)}>
                <FaTimes />
              </RemoveImageButton>
            </PostImageContainer>
          )}
          <StyledTextarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            autoFocus
          />
          <EditActions>
            <StyledButton onClick={handleCancelEdit}>Cancel</StyledButton>
            <StyledButton $primary onClick={handleSaveEdit}>
              Save
            </StyledButton>
          </EditActions>
        </EditForm>
      ) : (
        <>
          {post.imageUrl && (
            <PostImage src={post.imageUrl} alt="Post content" />
          )}
          {post.content && <Content>{post.content}</Content>}
        </>
      )}

      {!isEditing && (
        <Footer>
          <LikeButton
            onClick={handleToggleLike}
            isLiked={currentUserId ? post.likes.includes(currentUserId) : false}
            likeCount={post.likes.length}
          />
          {isEdited && <EditedLabel>edited</EditedLabel>}
        </Footer>
      )}
    </Card>
  );
};
