import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import ShopPage from "./pages/ShopPage";

function App() {
  const [page, setPage] = useState<"shop" | "login">("shop");

  return (
    <>
      <div hidden={page !== "shop"}>
        <ShopPage onOpenLogin={() => setPage("login")} />
      </div>
      {page === "login" && <LoginPage onBack={() => setPage("shop")} />}
    </>
  );
}

export default App;
