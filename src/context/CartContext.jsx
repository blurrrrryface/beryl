import { createContext, useState, useContext, useMemo, useEffect } from "react";
import { loadProducts } from "../api/catalog";

const CART_STORAGE_KEY = "beryl_cart_v1";

const PROMO_CODES = {
  BERYL10: 0.1,
  BERYL20: 0.2,
  BERYL30: 0.3,
};

const CartContext = createContext(null);

function readCartFromLocalStorage() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      return JSON.parse(savedCart);
    } else return [];
  } catch (error) {
    console.error("Error reading cart from localStorage:", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [rawItems, setRawItems] = useState(readCartFromLocalStorage);
  const [promoCode, setPromoCode] = useState("");

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rawItems));
  }, [rawItems]);

  const items = useMemo(() => {
    const products = loadProducts();
    return rawItems
      .map((rawItem) => {
        const product = products.find(
          (p) =>
            p.product_id === String(rawItem.product_id) &&
            p.variant_id === String(rawItem.variant_id),
        );

        if (!product) return null;

        const maxStock = Number(product.size_to_quantity?.[rawItem.size] ?? 0);

        const unitPrice =
          product.is_sale && product.discount_price
            ? Number(product.discount_price)
            : Number(product.base_price);
        return {
          ...rawItem,
          name: product.brand,
          color: product.color,
          img_name: product.img_name,
          availableSizes: product.size_to_quantity ?? {},
          unitPrice,
          maxStock,
          lineTotal: unitPrice * rawItem.quantity,
        };
      })
      .filter(Boolean);
  }, [rawItems]);

  const addToCart = (product, size, amount = 1) => {
    if (!product || !size)
      return { ok: false, message: "Invalid product or size." };

    const maxStock = Number(product.size_to_quantity?.[size] ?? 0);
    if (maxStock <= 0)
      return { ok: false, message: "Selected size is out of stock." };

    const cartKey = `${product.product_id}_${product.variant_id}_${size}`;

    setRawItems((prevItems) => {
      const existing = prevItems.find((item) => item.cartKey === cartKey);
      if (existing) {
        const nextQty = Math.min(existing.quantity + amount, maxStock);
        return prevItems.map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: nextQty } : item,
        );
      }
      return [
        ...prevItems,
        {
          cartKey,
          product_id: String(product.product_id),
          variant_id: String(product.variant_id),
          size,
          quantity: Math.min(amount, maxStock),
        },
      ];
    });
    return { ok: true, message: "Item added to cart." };
  };

  const updateSize = (oldCartKey, newSize) => {
    setRawItems((prev) => {
      const target = prev.find((item) => item.cartKey === oldCartKey);
      if (!target || target.size === newSize) return prev;

      const newCartKey = `${target.product_id}_${target.variant_id}_${newSize}`;
      const existing = prev.find((item) => item.cartKey === newCartKey);
      const hydrated = items.find((item) => item.cartKey === oldCartKey);
      const maxStock = Number(hydrated?.availableSizes?.[newSize] ?? 0);

      if (existing) {
        return prev
          .filter((item) => item.cartKey !== oldCartKey)
          .map((item) => {
            const stockQty = Math.min(
              item.quantity + target.quantity,
              maxStock,
            );
            return item.cartKey === newCartKey
              ? { ...item, quantity: stockQty }
              : item;
          });
      }

      return prev.map((item) =>
        item.cartKey === oldCartKey
          ? {
              ...item,
              size: newSize,
              cartKey: newCartKey,
              quantity: Math.min(item.quantity, maxStock),
            }
          : item,
      );
    });
  };

  const updateQuantity = (cartKey, newQuantity) => {
    setRawItems((prevItems) => {
      if (newQuantity <= 0) {
        return prevItems.filter((item) => item.cartKey !== cartKey);
      }
      const hydrated = items.find((i) => i.cartKey === cartKey);
      const maxStock = hydrated?.maxStock ?? 99;
      const clampedQty = Math.min(newQuantity, maxStock);

      return prevItems.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: clampedQty } : item,
      );
    });
  };

  const removeFromCart = (cartKey) => {
    setRawItems((prevItems) =>
      prevItems.filter((item) => item.cartKey !== cartKey),
    );
  };

  const clearCart = () => {
    setRawItems([]);
    setPromoCode("");
  };

  const applyPromoCode = (code) => {
    const normalized = code.trim().toUpperCase();
    if (!PROMO_CODES[normalized]) {
      return { ok: false, message: "Invalid promo code." };
    }
    setPromoCode(normalized);
    return { ok: true, message: "Promo code applied." };
  };

  const subTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.lineTotal, 0),
    [items],
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const discountRate = PROMO_CODES[promoCode] ?? 0;
  const discountAmount = subTotal * discountRate;
  const discountTotal = subTotal - discountAmount;

  const salesTax = items.length > 0 ? +(discountTotal * 0.07).toFixed(2) : 0;
  const deliveryFee = items.length > 0 ? (discountTotal >= 2000 ? 0 : 10) : 0;
  const total = +(discountTotal + salesTax + deliveryFee).toFixed(2);

  const value = {
    items,
    totalItems,
    subTotal,
    discountRate,
    promoCode,
    salesTax,
    deliveryFee,
    total,
    addToCart,
    updateSize,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
