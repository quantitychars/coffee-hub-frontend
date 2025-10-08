// src/pages/ShopPage/ShopPage.tsx
import { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addItem, removeItem } from "../../store/cartSlice"; // Переконайся, що імпорт addToCart правильний
import { type Product } from "../../types";
import api from "../../api";
import { Loader } from "../../components/Loader/Loader";
import { StyledInput } from "../../components/UI/FormElements";
import { FaShoppingCart, FaCheck } from "react-icons/fa";

// --- ДАНІ ДЛЯ КАТЕГОРІЙ ---
const CATEGORIES = ["All", "Кава", "Десерти", "Зерно", "Девайси"];

// --- Styled Components ---
const ShopContainer = styled.div`
  max-width: 1200px; /* Обмежуємо максимальну ширину для кращої читабельності */
  margin: 0 auto; /* ЦЕНТРУЄМО весь контейнер */
`;
const FiltersContainer = styled.div`
  display: flex;
  flex-direction: column;

  gap: 25px;
  margin-bottom: 30px;
`;
const CategoryTabs = styled.div`
  display: flex;
  gap: 15px;
  padding-top: 65px;
  flex-wrap: wrap;
`;
const CategoryButton = styled.button<{ $isActive: boolean }>`
  background-color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.primary : theme.colors.surface};
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.background : theme.colors.text};
  border: 1px solid
    ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primary : "transparent"};
  padding: 12px 25px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;
const ProductGrid = styled.div`
  display: grid;
  /* Замість auto-fill, використаємо фіксовану кількість колонок */
  grid-template-columns: repeat(2, 1fr); // <-- ЗАВЖДИ ДВА РЯДИ (колонки)
  gap: 30px;

  /* Адаптивність для менших екранів */
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProductCard = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative; // Потрібно для позиціонування кнопки

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
  }
`;

const CardImageContainer = styled.div`
  width: 100%;
  height: 220px;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(
      to top,
      ${({ theme }) => theme.colors.surface},
      transparent
    );
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const CardBody = styled.div`
  padding: 20px;
  margin-top: -50px; // "Піднімаємо" текст на градієнт
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

const CardInfo = styled.div``;

const CardTitle = styled.h3`
  margin: 0 0 5px 0;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.text};
`;

const CardPrice = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
`;

const AddToCartButton = styled.button<{ $isInCart: boolean }>`
  background-color: ${({ theme, $isInCart }) =>
    $isInCart ? theme.colors.success : theme.colors.surface};
  color: ${({ theme, $isInCart }) =>
    $isInCart ? theme.colors.white : theme.colors.primary};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  width: 45px;
  height: 45px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  transition: all 0.2s;
  flex-shrink: 0; // Запобігає стисканню кнопки

  &:hover {
    transform: scale(1.1);
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.background};
  }
`;

export const ShopPage = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // ВИПРАВЛЕНО: повернули сортування
  const [sortBy, setSortBy] = useState("default");

  // ВИПРАВЛЕНО: додали useEffect
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await api.get("/products");
        setAllProducts(response.data.products ?? response.data.data);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    let result = allProducts.filter((p) => p.categories !== "hidden");

    if (categoryFilter !== "All") {
      result = result.filter((p) => p.categories === categoryFilter);
    }
    if (searchTerm) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // ВИПРАВЛЕНО: повернули логіку сортування
    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.currentPrice - b.currentPrice);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.currentPrice - a.currentPrice);
    }

    return result;
  }, [allProducts, categoryFilter, searchTerm, sortBy]); // Додали sortBy в залежності

  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const isInCart = (itemId: string) =>
    cartItems.some((item) => item._id === itemId);

  const handleCartClick = (product: Product) => {
    if (isInCart(product._id)) {
      dispatch(removeItem(product._id));
      toast.error(`${product.name} removed from cart!`);
    } else {
      // ВИПРАВЛЕНО: використовуємо addToCart
      dispatch(addItem(product));
      toast.success(`${product.name} added to cart!`);
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <div>{error}</div>;

  return (
    <ShopContainer>
      <FiltersContainer>
        <CategoryTabs>
          {CATEGORIES.map((category) => (
            <CategoryButton
              key={category}
              $isActive={categoryFilter === category}
              onClick={() => setCategoryFilter(category)}
            >
              {category}
            </CategoryButton>
          ))}
        </CategoryTabs>

        <StyledInput
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </FiltersContainer>
      <ProductGrid>
        {filteredAndSortedProducts.map((product) => (
          <ProductCard key={product._id}>
            <CardImageContainer>
              <CardImage src={product.imageUrls[0]} alt={product.name} />
            </CardImageContainer>
            <CardBody>
              <CardInfo>
                <CardTitle>{product.name}</CardTitle>
                <CardPrice>${product.currentPrice.toFixed(2)}</CardPrice>
              </CardInfo>
              <AddToCartButton
                onClick={() => handleCartClick(product)}
                $isInCart={isInCart(product._id)}
              >
                {isInCart(product._id) ? "✓" : <FaShoppingCart />}
              </AddToCartButton>
            </CardBody>
          </ProductCard>
        ))}
      </ProductGrid>
    </ShopContainer>
  );
};
