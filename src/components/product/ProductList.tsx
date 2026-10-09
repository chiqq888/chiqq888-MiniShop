import ProductCard from "./ProductCard";
import type { Product } from "../../types/product";

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetail: (product: Product) => void;
}

function ProductList({ products, onAddToCart, onViewDetail }: ProductListProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 max-xs:grid-cols-1">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.title}
          price={product.price}
          image={product.image}
          category={product.category}
          rating={product.rating}
          onAddToCart={() => onAddToCart(product)}
          onViewDetail={() => onViewDetail(product)}
        />
      ))}
    </div>
  );
}
export default ProductList;
