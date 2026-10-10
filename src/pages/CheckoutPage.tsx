import { useEffect, useRef, useState, type FormEvent } from "react";
import undoLeft from "../assets/undo-left-round-svgrepo-com.svg";
import Footer from "../components/layout/Footer";
import HeaderBar from "../components/layout/HeaderBar";
import ProductImage from "../components/product/ProductImage";
import Icon from "../components/ui/Icon";
import type { CartItem } from "../types/cart";

interface CheckoutPageProps {
  items: CartItem[];
  cartCount: number;
  onBack: () => void;
  onOpenLogin: () => void;
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const inputClass =
  "min-h-11 w-full rounded-shop border border-shop-border bg-white px-6 text-sm outline-none transition-colors focus:border-shop-ink";

function CheckoutPage({ items, cartCount, onBack, onOpenLogin }: CheckoutPageProps) {
  const [reviewed, setReviewed] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewed(true);
  }

  return (
    <div className="min-h-screen bg-shop-bg">
      <HeaderBar>
        <button
          type="button"
          onClick={onBack}
          aria-label="chiqq chiSHOP กลับไปตะกร้า"
          className="flex min-h-11 items-center"
        >
          <img className="h-7 w-auto" src="/chiqq_chiSHOP.svg" alt="" />
        </button>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="กลับไปตะกร้า"
            className="grid size-11 shrink-0 place-items-center rounded-shop border border-shop-border bg-white transition-colors hover:bg-shop-bg"
          >
            <img className="size-5" src={undoLeft} alt="" />
          </button>
          <button
            type="button"
            onClick={onOpenLogin}
            aria-label="เข้าสู่ระบบ"
            className="grid size-11 shrink-0 place-items-center rounded-shop border border-shop-border bg-white transition-colors hover:bg-shop-bg"
          >
            <Icon name="user" className="size-[22px]" />
          </button>
        </div>
      </HeaderBar>

      <main className="mx-auto w-[90%] max-w-[1320px] pt-8 sm:pt-12">
        <div className="mb-8">
          <h1 ref={titleRef} tabIndex={-1} className="text-2xl font-semibold outline-none">ชำระเงิน</h1>
          <p className="mt-2 text-sm text-shop-muted">
            ตรวจสอบสินค้าและกรอกข้อมูลสำหรับจัดส่ง
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] lg:gap-8">
          <form
            className="rounded-shop border border-shop-border bg-white p-6 sm:p-8 lg:min-h-[900px]"
            onSubmit={handleSubmit}
            onChange={() => setReviewed(false)}
          >
            <h2 className="mb-6 text-lg font-semibold">ข้อมูลจัดส่ง</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="sr-only" htmlFor="checkout-name">ชื่อและนามสกุล</label>
                <input id="checkout-name" name="fullName" className={inputClass} placeholder="ชื่อและนามสกุล" autoComplete="name" required />
              </div>
              <div>
                <label className="sr-only" htmlFor="checkout-email">อีเมล</label>
                <input id="checkout-email" name="email" className={inputClass} type="email" placeholder="อีเมล" autoComplete="email" required />
              </div>
              <div>
                <label className="sr-only" htmlFor="checkout-phone">เบอร์โทรศัพท์</label>
                <input id="checkout-phone" name="phone" className={inputClass} type="tel" placeholder="เบอร์โทรศัพท์" autoComplete="tel" required />
              </div>
              <div className="sm:col-span-2">
                <label className="sr-only" htmlFor="checkout-address">ที่อยู่จัดส่ง</label>
                <textarea id="checkout-address" name="address" className={`${inputClass} min-h-28 py-3`} placeholder="ที่อยู่จัดส่ง (บ้านเลขที่ ถนน ตำบล/แขวง อำเภอ/เขต)" autoComplete="street-address" required />
              </div>
              <div>
                <label className="sr-only" htmlFor="checkout-province">จังหวัด</label>
                <input id="checkout-province" name="province" className={inputClass} placeholder="จังหวัด" autoComplete="address-level1" required />
              </div>
              <div>
                <label className="sr-only" htmlFor="checkout-postcode">รหัสไปรษณีย์</label>
                <input id="checkout-postcode" name="postcode" className={inputClass} placeholder="รหัสไปรษณีย์ 5 หลัก" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} required />
              </div>
            </div>

            <section className="mt-8 border-t border-shop-border pt-6" aria-labelledby="payment-title">
              <h2 id="payment-title" className="text-lg font-semibold">การชำระเงิน</h2>
              <p className="mt-3 rounded-shop bg-shop-bg px-5 py-4 text-sm leading-6 text-shop-muted">
                กรอกเพื่อดูตัวอย่างหน้าชำระเงินเท่านั้น ระบบยังไม่รองรับการชำระเงินจริง
                กรุณาอย่ากรอกข้อมูลบัตรจริง ข้อมูลจะไม่ถูกส่งหรือบันทึก
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="sr-only" htmlFor="checkout-card-name">ชื่อบนบัตร (ตัวอย่าง)</label>
                  <input id="checkout-card-name" name="cardName" className={inputClass} placeholder="ชื่อบนบัตร (ตัวอย่าง)" autoComplete="off" />
                </div>
                <div className="sm:col-span-2">
                  <label className="sr-only" htmlFor="checkout-card-number">หมายเลขบัตร (ตัวอย่าง)</label>
                  <input id="checkout-card-number" name="cardNumber" className={inputClass} placeholder="หมายเลขบัตร (ตัวอย่าง)" inputMode="numeric" autoComplete="off" />
                </div>
                <div>
                  <label className="sr-only" htmlFor="checkout-card-expiry">วันหมดอายุ (MM/YY)</label>
                  <input id="checkout-card-expiry" name="cardExpiry" className={inputClass} placeholder="วันหมดอายุ (MM/YY)" autoComplete="off" />
                </div>
                <div>
                  <label className="sr-only" htmlFor="checkout-card-cvc">รหัสความปลอดภัย (ตัวอย่าง)</label>
                  <input id="checkout-card-cvc" name="cardCvc" className={inputClass} placeholder="รหัสความปลอดภัย" inputMode="numeric" autoComplete="off" />
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={items.length === 0}
              className="mt-6 min-h-11 w-full rounded-shop bg-shop-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#454545] disabled:cursor-not-allowed disabled:opacity-50"
            >
              ตรวจสอบข้อมูล
            </button>
            <p className="mt-3 text-sm leading-6 text-shop-muted" role="status" aria-live="polite">
              {reviewed && "ตรวจสอบข้อมูลแล้ว ระบบสั่งซื้อและชำระเงินจริงยังไม่เปิดใช้งาน สินค้าในตะกร้าของคุณยังอยู่ครบ"}
            </p>
          </form>

          <aside className="flex min-h-0 flex-col rounded-shop border border-shop-border bg-white p-6 sm:p-8 lg:h-[900px]" aria-labelledby="order-title">
              <div className="flex items-center justify-between gap-3">
                <h2 id="order-title" className="text-lg font-semibold">สรุปรายการ</h2>
                <span className="text-sm text-shop-muted">{cartCount} ชิ้น</span>
              </div>
              <ul className="mt-5 min-h-0 flex-1 divide-y divide-shop-border overflow-y-auto overscroll-contain">
                {items.map((item) => (
                  <li key={item.id} className="flex items-start gap-4 py-5">
                    <div className="h-20 w-16 shrink-0 rounded-shop bg-shop-bg p-2">
                      <ProductImage image={item.image} name={item.title} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium">{item.title}</h3>
                      <p className="mt-2 text-xs text-shop-muted">
                        {item.quantity} ชิ้น × {currency.format(item.price)}
                      </p>
                      <p className="mt-2 text-sm font-semibold">{currency.format(item.price * item.quantity)}</p>
                    </div>
                  </li>
                ))}
              </ul>
              {items.length === 0 && <p className="py-6 text-sm text-shop-muted">ตะกร้ายังว่างอยู่</p>}
              <div className="mt-auto border-t border-shop-border pt-5">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-shop-muted">ค่าจัดส่ง</span>
                  <span>ยังไม่กำหนด</span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="font-medium">ยอดรวมสินค้า</span>
                  <strong className="text-2xl">{currency.format(total)}</strong>
                </div>
                <p className="mt-2 text-xs leading-5 text-shop-muted">
                  ราคาเป็น USD ตามข้อมูลสินค้าเดิม และยังไม่รวมค่าจัดส่ง
                </p>
                <button type="button" onClick={onBack} className="mt-6 min-h-11 w-full rounded-shop border border-shop-border text-sm text-shop-muted transition-colors hover:bg-shop-bg hover:text-shop-ink">
                  แก้ไขสินค้าในตะกร้า
                </button>
              </div>
          </aside>
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default CheckoutPage;
