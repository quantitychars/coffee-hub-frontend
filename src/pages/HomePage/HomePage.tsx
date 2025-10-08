// src/pages/HomePage/HomePage.tsx (ПОВНІСТЮ ГОТОВИЙ ФАЙЛ)
import { useState, useRef } from "react";
import styled from "styled-components";
import { FaImage, FaTimes } from "react-icons/fa";
import { Loader } from "../../components/Loader/Loader";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { PostCard } from "../../components/PostCard/PostCard";
import { type Post } from "../../types";
import api from "../../api";
import { StyledButton, StyledTextarea } from "../../components/UI/FormElements";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import { Modal } from "../../components/UI/Modal";
import { EventQuiz } from "./EventQuiz";
import { FeedbackCard } from "./FeedbackCard";
const PageGrid = styled.div`
  display: grid;
  grid-template-columns: 65% 1fr;
  width: 100%;
  flex-grow: 1;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const FeedColumn = styled.div`
  padding: 20px 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const RightColumn = styled.div`
  padding: 20px 30px;
  border-left: 1px solid ${({ theme }) => theme.colors.surface};

  @media (max-width: 1024px) {
    border-left: none;
    border-top: 1px solid ${({ theme }) => theme.colors.surface};
  }
`;

const RightColumnContent = styled.div`
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
  gap: 370px;
`;

// --- Styled Components для стрічки ---
const CreatePostForm = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: 16px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const PostActions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
`;

// --- ПЕРЕВІР ОСОБЛИВО ЦЕЙ БЛОК ---
const Feed = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
`;

interface MessageProps {
  $isError?: boolean;
}
const Message = styled.div<MessageProps>`
  text-align: center;
  color: ${({ theme, $isError }) =>
    $isError ? theme.colors.error : theme.colors.secondary};
  margin-top: 40px;
  padding: 20px;
`;
const LoadingIndicator = styled(Message)``;
const FileAttachmentPreview = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.background};
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.secondary};
`;
const FileName = styled.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-right: 10px;
`;
const DetachButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.secondary};
  cursor: pointer;
  font-size: 16px;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  &:hover {
    color: ${({ theme }) => theme.colors.error};
    background-color: ${({ theme }) => theme.colors.surface};
  }
`;
export const HomePage = () => {
  const { user } = useAuth();
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const {
    items: posts,
    isLoading,
    error,
    hasNextPage,
    observerRef,
    addItem,
    updateItem,
    removeItem,
  } = useInfiniteScroll<Post>("/comments");

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setNewPostImage(file);
    if (event.target) event.target.value = "";
  };
  const detachImage = () => setNewPostImage(null);
  const handleCreatePost = async () => {
    if ((!newPostContent.trim() && !newPostImage) || isSubmitting) return;
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("content", newPostContent);
    formData.append("product", "68c9b155b91a808653d39418");
    if (newPostImage) formData.append("image", newPostImage);
    try {
      const response = await api.post<Post>("/comments", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      addItem(response.data);
      setNewPostContent("");
      setNewPostImage(null);
    } catch (err) {
      console.error("Failed to create post", err);
      alert("Error: Could not create post.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleDeletePost = async () => {
    if (!postToDelete) return;
    try {
      await api.delete(`/comments/${postToDelete}`);
      removeItem(postToDelete);
      setPostToDelete(null);
    } catch (err) {
      alert("Could not delete the post.");
    }
  };
  console.log({ isLoading, error, postsCount: posts.length, posts });
  if (isLoading && posts.length === 0) return <Loader />;
  if (error && posts.length === 0) return <Message $isError>{error}</Message>;
  // return (
  //   <div>
  //     <h1>Test: Post Feed</h1>
  //     <p>Posts found: {posts.length}</p>

  //     <div style={{ display: "grid", gap: "20px", border: "3px solid lime" }}>
  //       {posts.map((post) => (
  //         <PostCard
  //           key={post._id}
  //           post={post}
  //           onUpdate={updateItem}
  //           onDelete={() => setPostToDelete(post._id)}
  //           currentUserId={user?._id}
  //         />
  //       ))}
  //     </div>
  //   </div>
  // );
  return (
    <>
      <PageGrid>
        {/* --- ЛІВА КОЛОНКА --- */}
        <FeedColumn>
          <CreatePostForm>
            <StyledTextarea
              placeholder="What's on your mind?"
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
            />
            {newPostImage && (
              <FileAttachmentPreview>
                <FileName>{newPostImage.name}</FileName>
                <DetachButton onClick={detachImage}>
                  <FaTimes />
                </DetachButton>
              </FileAttachmentPreview>
            )}
            <input
              type="file"
              ref={imageInputRef}
              style={{ display: "none" }}
              accept="image/png, image/jpeg"
              onChange={handleImageSelect}
            />
            <PostActions>
              <StyledButton onClick={() => imageInputRef.current?.click()}>
                <FaImage />
              </StyledButton>
              <StyledButton
                $primary
                onClick={handleCreatePost}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Posting..." : "Post"}
              </StyledButton>
            </PostActions>
          </CreatePostForm>

          {posts.length > 0 ? (
            <Feed>
              {posts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onUpdate={updateItem}
                  onDelete={() => setPostToDelete(post._id)}
                  currentUserId={user?._id}
                />
              ))}
            </Feed>
          ) : (
            !isLoading && <Message>No posts yet. Be the first!</Message>
          )}

          {hasNextPage && <div ref={observerRef} style={{ height: "1px" }} />}
          {isLoading && posts.length > 0 && (
            <LoadingIndicator>Loading more posts...</LoadingIndicator>
          )}
          {!hasNextPage && posts.length > 0 && (
            <Message>You have seen it all</Message>
          )}
        </FeedColumn>

        {/* --- ПРАВА КОЛОНКА --- */}
        <RightColumn>
          <RightColumnContent>
            <EventQuiz />
            <FeedbackCard />
          </RightColumnContent>
        </RightColumn>
      </PageGrid>

      {/* Модальне вікно */}
      <Modal isOpen={!!postToDelete} onClose={() => setPostToDelete(null)}>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ marginBottom: "16px" }}>Confirm Deletion</h2>
          <p style={{ marginBottom: "24px", color: "var(--color-secondary)" }}>
            Are you sure you want to delete this post? This action cannot be
            undone.
          </p>
          <div
            style={{ display: "flex", justifyContent: "center", gap: "16px" }}
          >
            <StyledButton onClick={() => setPostToDelete(null)}>
              Cancel
            </StyledButton>
            <StyledButton $primary onClick={handleDeletePost}>
              Delete
            </StyledButton>
          </div>
        </div>
      </Modal>
    </>
  );
};
