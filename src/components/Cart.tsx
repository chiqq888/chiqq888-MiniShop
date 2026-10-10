import Modal from "./ui/Modal";
import ProductImage from "./product/ProductImage";
import Icon from "./ui/Icon";
import checkCircle from "../assets/check-circle-svgrepo-com.svg";
import type { CartItem, QuantityChange } from "../types/cart";
import type { Product } from "../types/product";

interface CartProps {
  items: CartItem[];
  cartCount: number;
  allSelected: boolean;
  selectedCount: number;
  selectedTotal: number;
  onClose: () => void;
  onCheckout: () => void;
  onChangeQuantity: (id: Product["id"], delta: QuantityChange) => void;
  onRemove: (item: CartItem) => void;
  onRemoveSelected: () => void;
  onToggleSelection: (id: Product["id"]) => void;
  onToggleAllSelection: () => void;
}

function Cart({
  items, cartCount, allSelected, selectedCount, selectedTotal,
  onClose, onCheckout, onChangeQuantity, onRemove, onToggleSelection,
  onRemoveSelected, onToggleAllSelection,
}: CartProps) {
  function renderCart() {
    if (items.length === 0) {
      return (
        <div className="rounded-shop border border-dashed border-[#cfcfcf] bg-white px-5 py-[65px] text-center">
          <Icon
            name="cart"
            className="mx-auto mb-[15px] size-[45px] opacity-50"
          />
          <h3 className="text-xl font-medium">ตะกร้ายังว่างอยู่</h3>
          <p className="mt-[7px] mb-[22px] text-sm text-shop-muted">
            เลือกสิ่งที่คุณชอบ แล้วเพิ่มลงตะกร้าได้เลย
          </p>
          <button
            type="button"
            onClick={onClose}
            className="
              inline-flex min-h-[46px] items-center justify-center gap-3
              rounded-shop border border-shop-ink bg-shop-ink px-[18px] py-2.5
              font-medium text-white transition-colors duration-200
              hover:bg-[#454545] motion-reduce:transition-none
            "
          >
            เลือกดูสินค้า
          </button>
        </div>
      );
    }

    return (
      <>
        <div className="flex flex-col gap-3">
          {items.map(function (item) {
            const itemTotal =
              Math.round(item.price * item.quantity * 100) / 100;
            return (
              <div
                key={item.id}
                className={`flex flex-wrap gap-2.5 rounded-shop border p-4 transition-colors sm:flex-nowrap sm:gap-[18px] ${
                  item.selectedForCheckout
                    ? "border-green-500 bg-white"
                    : "border-shop-border bg-white"
                }`}
              >
                <div
                  className="
                    h-[90px] w-[68px] shrink-0 rounded-shop bg-[#f4f4f4] p-2.5
                    sm:h-[110px] sm:w-[95px] sm:p-[15px]
                  "
                >
                  <ProductImage image={item.image} name={item.title} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-medium">{item.title}</h3>
                  <p className="my-1.5 text-[13px] text-[#737373]">
                    ${item.price} / ชิ้น
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center overflow-hidden rounded-shop border border-shop-border">
                      <button
                        className="h-[34px] w-9 bg-shop-bg"
                        aria-label={`ลดจำนวน ${item.title}`}
                        onClick={() => onChangeQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span className="px-3 text-sm">{item.quantity}</span>
                      <button
                        className="h-[34px] w-9 bg-shop-bg"
                        aria-label={`เพิ่มจำนวน ${item.title}`}
                        onClick={() => onChangeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className={`grid size-9 shrink-0 place-items-center rounded-shop border transition-colors ${
                        item.selectedForCheckout
                          ? "border-green-600 bg-green-600 hover:bg-green-700"
                          : "border-shop-border bg-shop-bg hover:bg-[#ebebeb]"
                      }`}
                      aria-label={`เลือก ${item.title} เพื่อชำระเงิน`}
                      aria-pressed={item.selectedForCheckout}
                      onClick={() => onToggleSelection(item.id)}
                    >
                      <img
                        aria-hidden="true"
                        alt=""
                        src={checkCircle}
                        className={`size-[22px] ${
                          item.selectedForCheckout ? "brightness-0 invert" : "grayscale opacity-60"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div
                  className="
                    flex w-full items-center justify-between gap-[15px]
                    sm:w-auto sm:flex-col sm:items-end sm:justify-start
                  "
                >
                  <strong className="text-[15px] whitespace-nowrap">
                    ${itemTotal}
                  </strong>
                  <button
                    className="rounded-shop p-[7px] text-[13px] text-[#5d5d5d] underline underline-offset-4"
                    aria-label={`ลบ ${item.title} ออกจากตะกร้า`}
                    onClick={() => onRemove(item)}
                  >
                    ลบสินค้า
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <section className="pt-[25px]" aria-label="สรุปตะกร้า">
          <div className="flex justify-between">
            <span className="inline-flex items-center gap-2">
              <Icon name="dollar" />
              รวมสินค้าที่เลือก
            </span>
            <strong className="text-[26px]">${selectedTotal}</strong>
          </div>
          <p className="mt-2 text-sm text-shop-muted" aria-live="polite">
            เลือก {selectedCount} ชิ้น จาก {cartCount} ชิ้น
            {selectedCount === 0 && " — เลือกสินค้าที่ต้องการชำระเงินก่อน"}
          </p>
          <p className="mt-2.5 mb-[23px] text-xs text-[#777]">
            ตะกร้าตัวอย่างสำหรับ MiniShop React ไม่มีการชำระเงินจริง
          </p>
          <button
            type="button"
            onClick={onCheckout}
            disabled={selectedCount === 0}
            className="
              inline-flex min-h-[46px] w-full items-center justify-center gap-3
              rounded-shop border border-shop-ink bg-shop-ink px-[18px] py-2.5
              font-medium text-white transition-colors duration-200
              hover:bg-[#454545] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none
            "
          >
            ชำระเงิน
          </button>
          <button
            type="button"
            onClick={onClose}
            className="mt-3 min-h-11 w-full rounded-shop border border-shop-border text-sm text-shop-muted transition-colors hover:bg-shop-bg hover:text-shop-ink"
          >
            เลือกซื้อต่อ
          </button>
        </section>
      </>
    );
  }

  return (
    <Modal
      title={`ตะกร้าของคุณ (${cartCount} ชิ้น)`}
      onClose={onClose}
      headerAction={items.length > 0 ? (
        <>
          {selectedCount > 0 && (
            <button
              type="button"
              onClick={onRemoveSelected}
              className="min-h-9 rounded-shop border border-shop-border px-2 text-xs text-shop-muted transition-colors hover:bg-shop-bg hover:text-shop-ink sm:px-3 sm:text-sm"
            >
              ลบสินค้า
            </button>
          )}
          <button
            type="button"
            onClick={onToggleAllSelection}
            aria-pressed={allSelected}
            className={`min-h-9 rounded-shop border px-2 text-xs transition-colors sm:px-3 sm:text-sm ${
              allSelected
                ? "border-red-600 bg-red-600 text-white hover:bg-red-700"
                : "border-shop-border text-shop-muted hover:bg-shop-bg hover:text-shop-ink"
            }`}
          >
            {allSelected ? "ยกเลิกการเลือกทั้งหมด" : "เลือกทั้งหมด"}
          </button>
        </>
      ) : undefined}
    >
      {renderCart()}
    </Modal>
  );
}

export default Cart;
