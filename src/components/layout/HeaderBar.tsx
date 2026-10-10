import type { ReactNode, Ref } from "react";

interface HeaderBarProps {
  children: ReactNode;
  headerRef?: Ref<HTMLElement>;
}

function HeaderBar({ children, headerRef }: HeaderBarProps) {
  return (
    <header
      ref={headerRef}
      className="flex min-h-16 items-center justify-between gap-3 border-b border-[#e5e5e5] bg-white px-[max(5%,calc((100vw-1320px)/2))] md:gap-[30px]"
    >
      {children}
    </header>
  );
}

export default HeaderBar;
