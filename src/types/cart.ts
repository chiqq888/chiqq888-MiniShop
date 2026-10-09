import type { Product } from "./product";

export interface CartItem extends Product {
  quantity: number;
}

export type QuantityChange = 1 | -1;
