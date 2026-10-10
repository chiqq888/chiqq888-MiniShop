import type { ProfileData } from "../types/profile";

function Profile({ name, contact }: ProfileData) {
  return (
    <section
      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 py-6 text-[#444] sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-8"
      aria-label="ข้อมูลผู้จัดทำ"
    >
      <p className="text-base text-shop-muted">จัดทำโดย</p>
      <p className="min-w-0 text-base font-medium wrap-anywhere">{name}</p>
      <p className="col-start-2 min-w-0 text-base sm:col-start-auto">
        {contact}
      </p>
    </section>
  );
}
export default Profile;
