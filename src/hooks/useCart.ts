import { useState } from "react";
import type { CartItem, QuantityChange } from "../types/cart";
import type { Product } from "../types/product";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  function addToCart(product: Product) {
    setCart((items) => {
      const exists = items.some((item) => item.id === product.id);
      if (!exists) return [...items, { ...product, quantity: 1 }];

      return items.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });
  }

  function changeQuantity(id: Product["id"], delta: QuantityChange) {
    setCart((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(item: CartItem) {
    setCart((items) => items.filter((product) => product.id !== item.id));
  }

  return { cart, cartCount, addToCart, changeQuantity, removeItem };
}
