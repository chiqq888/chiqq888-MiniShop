import { useState, type FormEvent } from "react";
import undoLeft from "../assets/undo-left-round-svgrepo-com.svg";
import facebookIcon from "../assets/facebook-svgrepo-com.svg";
import googleIcon from "../assets/google-svgrepo-com.svg";

interface LoginPageProps {
  onBack: () => void;
}

type AuthMode = "login" | "register";

function LoginPage({ onBack }: LoginPageProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [message, setMessage] = useState("");

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (
      mode === "register" &&
      formData.get("password") !== formData.get("confirmPassword")
    ) {
      setMessage("รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน");
      return;
    }

    setMessage(
      mode === "login"
        ? "ระบบเข้าสู่ระบบยังไม่พร้อมใช้งาน บัญชีจะเชื่อมต่อในภายหลัง"
        : "ระบบสมัครสมาชิกยังไม่พร้อมใช้งาน เราจะแจ้งให้ทราบเมื่อเปิดใช้งาน",
    );
  }

  function handleSocialLogin(provider: "Google" | "Facebook") {
    setMessage(`การเข้าสู่ระบบด้วย ${provider} ยังไม่พร้อมใช้งาน`);
  }

  const isRegister = mode === "register";

  return (
    <main className="flex min-h-screen items-center justify-center bg-shop-bg px-5 py-10">
      <section className="w-full max-w-[680px] rounded-[20px] border border-shop-border bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.07)] sm:p-9">
        <button
          type="button"
          onClick={() => (isRegister ? switchMode("login") : onBack())}
          className="mb-8 grid size-11 place-items-center rounded-shop border border-shop-border bg-white transition-colors hover:bg-shop-bg"
          aria-label={isRegister ? "กลับไปหน้าเข้าสู่ระบบ" : "กลับไปหน้าร้าน"}
        >
          <img className="size-5" src={undoLeft} alt="" aria-hidden="true" />
        </button>

        <div className="mb-7 flex items-center justify-between gap-3">
          <a
            href="#login-title"
            className="flex w-fit shrink-0 items-center"
            aria-label="chiqq chiSHOP"
          >
            <img
              className="h-7 w-auto"
              src="/chiqq_chiSHOP.svg"
              alt=""
              aria-hidden="true"
            />
          </a>
          <span className="max-w-[48%] text-right text-[9px] font-medium tracking-[1px] text-shop-muted sm:text-[11px] sm:tracking-[2px]">
            YOUR EVERYDAY, SIMPLIFIED
          </span>
        </div>
        <h1 id="login-title" className="mt-2 text-2xl font-semibold">
          {isRegister ? "สร้างบัญชี" : "เข้าสู่ระบบ"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-shop-muted">
          {isRegister
            ? "สมัครสมาชิกเพื่อเตรียมพร้อมสำหรับ MiniShop"
            : "เข้าสู่ระบบเพื่อใช้งาน MiniShop"}
        </p>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          {isRegister && (
            <div>
              <input
                className="min-h-11 w-full rounded-shop border border-shop-border px-6 text-sm outline-none transition focus:border-shop-ink"
                id="username"
                name="username"
                aria-label="ชื่อผู้ใช้"
                placeholder="ชื่อผู้ใช้"
                autoComplete="username"
                required
              />
            </div>
          )}
        
          <div>
            <input
              className="min-h-11 w-full rounded-shop border border-shop-border px-6 text-sm outline-none transition focus:border-shop-ink"
              id="account"
              name="account"
              aria-label={isRegister ? "อีเมล" : "ชื่อผู้ใช้หรืออีเมล"}
              placeholder={isRegister ? "อีเมล" : "ชื่อผู้ใช้หรืออีเมล"}
              type={isRegister ? "email" : "text"}
              autoComplete={isRegister ? "email" : "username"}
              required
            />
          </div>
        
          <div>
            <input
              className="min-h-11 w-full rounded-shop border border-shop-border px-6 text-sm outline-none transition focus:border-shop-ink"
              id="password"
              name="password"
              aria-label="รหัสผ่าน"
              placeholder="รหัสผ่าน"
              type="password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              minLength={6}
              required
            />
          </div>
        
          {isRegister && (
            <div>
              <input
                className="min-h-11 w-full rounded-shop border border-shop-border px-6 text-sm outline-none transition focus:border-shop-ink"
                id="confirm-password"
                name="confirmPassword"
                aria-label="ยืนยันรหัสผ่าน"
                placeholder="ยืนยันรหัสผ่าน"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
              />
            </div>
          )}

          <p className="pt-1 pl-6 text-left text-xs leading-5 text-shop-muted">
            By clicking continue,
            <br />
            you agree to our{" "}
            <strong className="font-semibold text-shop-ink">
              Terms of Service
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-shop-ink">
              Privacy Policy
            </strong>
          </p>

          <button
            className="min-h-11 w-full rounded-shop bg-shop-ink px-4 text-sm font-medium text-white transition hover:bg-[#3b3b3b]"
            type="submit"
          >
            {isRegister ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-shop-muted">
          <span className="h-px flex-1 bg-shop-border" />
          หรือเข้าสู่ระบบด้วย
          <span className="h-px flex-1 bg-shop-border" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            className="flex min-h-11 items-center justify-center gap-2 rounded-shop border border-shop-border bg-white text-sm text-shop-muted transition hover:bg-shop-bg hover:text-shop-ink"
          >
            <img className="size-5" src={googleIcon} alt="" aria-hidden="true" />
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin("Facebook")}
            className="flex min-h-11 items-center justify-center gap-2 rounded-shop border border-shop-border bg-white text-sm text-shop-muted transition hover:bg-shop-bg hover:text-shop-ink"
          >
            <img className="size-5" src={facebookIcon} alt="" aria-hidden="true" />
            Continue with Facebook
          </button>
        </div>

        <button
          type="button"
          className="mt-4 min-h-11 w-full rounded-shop border border-shop-border bg-white px-4 text-sm font-medium text-shop-muted transition hover:bg-shop-bg hover:text-shop-ink"
          onClick={() => switchMode(isRegister ? "login" : "register")}
        >
          {isRegister ? (
            <>
              มีบัญชีอยู่แล้ว?{" "}
              <span className="text-shop-ink underline decoration-black underline-offset-4">
                เข้าสู่ระบบ
              </span>
            </>
          ) : (
            <>
              ยังไม่มีบัญชี?{" "}
              <span className="text-shop-ink underline decoration-black underline-offset-4">
                สมัครสมาชิก
              </span>
            </>
          )}
        </button>

        <p className="mt-5 min-h-10 text-center text-xs leading-5 text-red-500" role="status" aria-live="polite">
          {message}
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
