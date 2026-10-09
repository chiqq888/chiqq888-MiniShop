import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/ibm-plex-sans-thai-looped/400.css";
import "@fontsource/ibm-plex-sans-thai-looped/500.css";
import "@fontsource/ibm-plex-sans-thai-looped/600.css";
import "./index.css";
import App from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("ไม่พบ root element สำหรับ MiniShop");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
