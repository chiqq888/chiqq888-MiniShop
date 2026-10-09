import type { Product } from "../types/product";

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;

  if (
    !("id" in value) || typeof value.id !== "number" ||
    !("title" in value) || typeof value.title !== "string" ||
    !("description" in value) || typeof value.description !== "string" ||
    !("image" in value) || typeof value.image !== "string" ||
    !("category" in value) || typeof value.category !== "string" ||
    !("price" in value) || typeof value.price !== "number" ||
    !Number.isFinite(value.price)
  ) return false;

  if (!("rating" in value) || value.rating === undefined) return true;

  const rating = value.rating;
  return (
    typeof rating === "object" && rating !== null &&
    "rate" in rating && typeof rating.rate === "number" &&
    "count" in rating && typeof rating.count === "number"
  );
}

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch("https://fakestoreapi.com/products", { signal });
  if (!response.ok) throw new Error("ไม่สามารถโหลดข้อมูลได้");

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isProduct)) {
    throw new Error("ข้อมูลสินค้าไม่ถูกต้อง");
  }

  return data;
}
