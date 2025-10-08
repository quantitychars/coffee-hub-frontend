// src/components/CartModal/CartModal.tsx
import { useState } from "react"; // <-- Додаємо useState
import styles from "./CartModal.module.css";
import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { removeItem, clearCart } from "../../store/cartSlice";
import toast from "react-hot-toast";

interface CartModalProps {
  onClose: () => void;
}

export const CartModal = ({ onClose }: CartModalProps) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  // --- ПОЧАТОК НОВИХ ЗМІН: Додаємо стан для кроків ---
  const [step, setStep] = useState(1); // 1: список товарів, 2: оплата, 3: успіх
  // --- КІНЕЦЬ НОВИХ ЗМІН ---

  const totalCost = cartItems.reduce((sum, item) => sum + item.currentPrice, 0);

  const handleRemoveItem = (itemId: string, itemName: string) => {
    dispatch(removeItem(itemId));
    toast.error(`${itemName} removed from cart.`);
  };

  // --- НОВА ФУНКЦІЯ: Симуляція успішної оплати ---
  const handleFinalizePayment = () => {
    // В реальному додатку тут був би запит на бекенд для створення Order
    // А також очищення кошика
    console.log("Payment successful!");
    dispatch(clearCart());
    setStep(3); // Переходимо на екран успіху
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className={styles.closeButton}>
          ×
        </button>

        {/* Крок 1: Список товарів */}
        {step === 1 && (
          <>
            <h2>Your Cart</h2>
            <div className={styles.cartItemsList}>
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item._id} className={styles.cartItem}>
                    <img
                      src={item.imageUrls[0]}
                      alt={item.name}
                      className={styles.itemImage}
                    />
                    <div className={styles.itemDetails}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.itemPrice}>
                        ${item.currentPrice.toFixed(2)}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item._id, item.name)}
                      className={styles.removeButton}
                    >
                      🗑️
                    </button>
                  </div>
                ))
              ) : (
                <p className={styles.emptyMessage}>Your cart is empty.</p>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className={styles.summary}>
                <div className={styles.total}>
                  <span>Total:</span>
                  <span>${totalCost.toFixed(2)}</span>
                </div>
                {/* --- ОНОВЛЕНО: Кнопка тепер перемикає на крок 2 --- */}
                <button
                  onClick={() => setStep(2)}
                  className={styles.checkoutButton}
                >
                  Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Крок 2: Фейкова оплата */}
        {step === 2 && (
          <>
            <h2>Payment Details</h2>
            <input
              type="text"
              placeholder="Card Number"
              className={styles.paymentInput}
            />
            <input
              type="text"
              placeholder="MM/YY"
              className={styles.paymentInput}
            />
            <input
              type="text"
              placeholder="CVC"
              className={styles.paymentInput}
            />
            <button
              onClick={handleFinalizePayment}
              className={styles.checkoutButton}
            >
              Pay ${totalCost.toFixed(2)}
            </button>
          </>
        )}

        {/* Крок 3: Успіх */}
        {step === 3 && (
          <div className={styles.successView}>
            <div className={styles.successIcon}>✓</div>
            <h2>Thank You!</h2>
            <p>Your order has been placed successfully.</p>
            <button onClick={onClose} className={styles.checkoutButton}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
