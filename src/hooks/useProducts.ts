import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import type { Product } from "../types/product";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadProducts() {
      try {
        const data = await getProducts(controller.signal);
        if (active) setProducts(data);
      } catch {
        if (active) setError("ไม่สามารถโหลดข้อมูลได้");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProducts();
    return () => {
      active = false;
      controller.abort();
    };
  }, [reload]);

  function retry() {
    setError("");
    setLoading(true);
    setReload((value) => value + 1);
  }

  return { products, loading, error, retry };
}
