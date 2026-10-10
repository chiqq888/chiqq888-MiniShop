import type { ProfileData } from "../types/profile";

function Profile({ name, email }: ProfileData) {
  return (
    <section
      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 py-6 text-[#444] sm:gap-x-8 lg:grid-cols-[auto_auto_auto_auto_minmax(0,1fr)]"
      aria-label="ข้อมูลผู้จัดทำ"
    >
      <p className="text-base text-shop-muted">จัดทำโดย</p>
      <p className="min-w-0 text-base font-medium wrap-anywhere">{name}</p>
      <p className="text-base text-shop-muted">ติดต่อ</p>
      <p className="min-w-0 text-base font-medium wrap-anywhere">{email}</p>
      <p className="col-span-full text-xs text-shop-muted lg:col-span-1 lg:text-right">
        © {new Date().getFullYear()} chiqq888. All rights reserved.
      </p>
    </section>
  );
}
export default Profile;
