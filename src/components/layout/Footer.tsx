import Profile from "../Profile";
import { profile } from "../../data/profile";

function Footer() {
  return (
    <footer className="mt-[38px] border-t border-shop-border pb-2 text-base text-shop-muted sm:mt-[55px]">
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 border-b border-shop-border py-6 md:grid-cols-[1fr_auto_1fr] md:gap-5">
        <img
          className="row-span-2 h-7 w-auto md:row-span-1"
          src="/chiqq_chiSHOP.svg"
          alt="chiqq chiSHOP"
        />
        <p className="text-left text-[11px] md:text-center">
          สิ่งที่ใช่ สำหรับทุกวันของคุณ
        </p>
        <strong className="text-left text-[11px] font-semibold text-[#333] md:text-right">
          YOUR EVERYDAY, SIMPLIFIED
        </strong>
      </div>
      <Profile {...profile} />
    </footer>
  );
}
export default Footer;
