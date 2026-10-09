import { useEffect, useState } from "react";
import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import ShopStats from "../components/home/ShopStats";
import ProductCatalog from "../components/product/ProductCatalog";
import ProductDetail from "../components/product/ProductDetail";
import Cart from "../components/Cart";
import Footer from "../components/layout/Footer";
import Toast from "../components/ui/Toast";
import Modal from "../components/ui/Modal";
import Profile from "../components/Profile";
import { profile } from "../data/profile";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";
import type { Product } from "../types/product";

function ShopPage() {
  const { products, loading, error, retry } = useProducts();
  const { cart, cartCount, addToCart, changeQuantity, removeItem } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2800);
    return () => clearTimeout(timer);
  }, [notice]);

  function openCart() {
    setCartOpen(true);
  }
  function closeCart() {
    setCartOpen(false);
  }
  function openProfile() {
    setProfileOpen(true);
  }
  function closeProfile() {
    setProfileOpen(false);
  }
  function closeDetail() {
    setSelectedProduct(null);
  }
  function closeNotice() {
    setNotice("");
  }

  function handleAddToCart(product: Product) {
    addToCart(product);
    setNotice(`เพิ่ม ${product.title} ลงตะกร้าแล้ว`);
  }

  return (
    <div className="min-h-screen">
      <a
        className="fixed -top-20 left-5 z-20 rounded-shop bg-shop-ink p-3 text-white focus:top-2.5"
        href="#main"
      >
        ข้ามไปยังเนื้อหา
      </a>
      <Header
        cartCount={cartCount}
        onOpenCart={openCart}
        onOpenProfile={openProfile}
      />
      <main id="main" className="mx-auto w-[90%] max-w-[1320px]">
        <div className="mt-[26px] mb-[26px] flex items-center justify-between gap-4 sm:mt-[38px]">
          <div>
            <p className="text-[11px] font-medium tracking-[2px] text-[#717171]">
              YOUR EVERYDAY, SIMPLIFIED
            </p>
            <h1 className="mt-[7px] text-xl font-medium tracking-[-.5px] sm:text-2xl">
              เลือกสิ่งที่ใช่ ให้ทุกวันของคุณ
            </h1>
          </div>
          <span className="hidden text-[11px] tracking-[2px] text-[#777] md:inline">
            MINISHOP / 2026
          </span>
        </div>
        <Hero />
        <ShopStats
          products={products}
          cartCount={cartCount}
          onOpenCart={openCart}
        />
        <ProductCatalog
          products={products}
          loading={loading}
          error={error}
          onRetry={retry}
          onAddToCart={handleAddToCart}
          onViewDetail={setSelectedProduct}
        />
        <Footer />
      </main>
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={closeDetail}
          onAddToCart={handleAddToCart}
        />
      )}
      {cartOpen && (
        <Cart
          items={cart}
          cartCount={cartCount}
          onClose={closeCart}
          onChangeQuantity={changeQuantity}
          onRemove={removeItem}
        />
      )}
      {profileOpen && (
        <Modal title="โปรไฟล์ผู้จัดทำ" onClose={closeProfile}>
          <Profile {...profile} />
        </Modal>
      )}
      <Toast message={notice} onClose={closeNotice} />
    </div>
  );
}
export default ShopPage;
