import type { Product } from "./product";

export interface CartItem extends Product {
  quantity: number;
  selectedForCheckout: boolean;
}

export type QuantityChange = 1 | -1;
