// src/components/SubscriptionModal/SubscriptionModal.tsx
import { useState, useEffect } from "react";
import styled from "styled-components";
import api from "../../api";
import { type Product } from "../../types";
import { Modal } from "../UI/Modal";
import { CustomSelect } from "../UI/CustomSelect";
import { StyledButton } from "../UI/FormElements";
import { FaCoffee, FaClock } from "react-icons/fa";

// --- Styled Components ---
const Title = styled.h2`
  text-align: center;
  margin-bottom: 24px;
`;

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px; /* Збільшимо відступ */
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.secondary};
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TimeInput = styled.input`
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  padding: 12px 15px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.surface};
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Summary = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.surface};
  text-align: center;
  color: ${({ theme }) => theme.colors.secondary};
`;

interface SubscriptionModalProps {
  userId: string;
  onClose: () => void;
}

export const SubscriptionModal = ({
  userId,
  onClose,
}: SubscriptionModalProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [pickupTime, setPickupTime] = useState("08:30");

  useEffect(() => {
    const fetchCoffee = async () => {
      try {
        const response = await api.get("/products?categories=Кава");
        setProducts(response.data.products ?? response.data.data);
      } catch (error) {
        console.error("Failed to fetch coffee options", error);
      }
    };
    fetchCoffee();
  }, []);

  const productOptions = products.map((p) => ({
    value: p._id,
    label: `${p.name} - $${p.currentPrice.toFixed(2)}`,
  }));

  const handleSubscription = () => {
    const selectedProduct = products.find((p) => p._id === selectedProductId);
    if (!selectedProduct) return;

    const subscriptionKey = `coffeeSubscription_${userId}`;
    const subscriptionDetails = {
      isActive: true,
      coffeeId: selectedProduct._id,
      coffeeName: selectedProduct.name,
      pickupTime: pickupTime,
      endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    };

    localStorage.setItem(subscriptionKey, JSON.stringify(subscriptionDetails));
    onClose();
  };

  const selectedProduct = products.find((p) => p._id === selectedProductId);
  const subscriptionCost = selectedProduct
    ? (selectedProduct.currentPrice * 5).toFixed(2)
    : "0.00";

  return (
    <Modal isOpen={true} onClose={onClose}>
      <Title>Налаштування Підписки</Title>
      <Form>
        <FormGroup>
          <Label>
            <FaCoffee />
            Оберіть напій:
          </Label>
          <CustomSelect
            placeholder="Вибрати каву"
            options={productOptions}
            value={selectedProductId}
            onChange={setSelectedProductId}
          />
        </FormGroup>
        <FormGroup>
          <Label>
            <FaClock />
            Бажаний час отримання:
          </Label>
          <TimeInput
            type="time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          />
        </FormGroup>
      </Form>
      <Summary>
        Всього за 5 днів: <strong>${subscriptionCost}</strong> (6-та кава
        безкоштовно!)
      </Summary>
      <StyledButton
        $primary
        onClick={handleSubscription}
        disabled={!selectedProductId}
        style={{ width: "100%", marginTop: "20px" }}
      >
        Підписатись
      </StyledButton>
    </Modal>
  );
};
