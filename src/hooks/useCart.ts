import { useState } from "react";
import type { CartItem, QuantityChange } from "../types/cart";
import type { Product } from "../types/product";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const allSelected = cart.length > 0 && cart.every((item) => item.selectedForCheckout);
  const selectedItems = cart.filter((item) => item.selectedForCheckout);
  const selectedCount = selectedItems.reduce(
    (count, item) => count + item.quantity, 0,
  );
  const selectedTotal =
    Math.round(
      selectedItems.reduce((total, item) => total + item.price * item.quantity, 0) * 100,
    ) / 100;

  function addToCart(product: Product) {
    setCart((items) => {
      const exists = items.some((item) => item.id === product.id);
      if (!exists) {
        return [...items, { ...product, quantity: 1, selectedForCheckout: false }];
      }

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

  function removeSelectedItems() {
    setCart((items) => items.filter((item) => !item.selectedForCheckout));
  }

  function toggleSelection(id: Product["id"]) {
    setCart((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, selectedForCheckout: !item.selectedForCheckout }
          : item,
      ),
    );
  }

  function toggleAllSelection() {
    setCart((items) => {
      const shouldSelect = !items.every((item) => item.selectedForCheckout);
      return items.map((item) => ({ ...item, selectedForCheckout: shouldSelect }));
    });
  }

  return {
    cart, cartCount, allSelected, selectedItems, selectedCount, selectedTotal,
    addToCart, changeQuantity, removeItem, removeSelectedItems,
    toggleSelection, toggleAllSelection,
  };
}
