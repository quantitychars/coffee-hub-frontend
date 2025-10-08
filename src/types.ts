export interface Post {
  _id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  customer: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  likes: string[];
  imageUrl?: string;
}

// Тип для одного товару
export interface Product {
  _id: string;
  name: string;
  currentPrice: number;
  imageUrls: string[];
  categories: string;
}

// Тип для профілю користувача
export interface UserProfile {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
}

// Тип для даних підписки
export interface Subscription {
  isActive: boolean;
  coffeeName: string;
  pickupTime: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  hasNextPage: boolean;
}
