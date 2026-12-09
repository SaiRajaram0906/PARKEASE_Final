import { createRoot } from "react-dom/client";
import { setBaseUrl } from "@workspace/api-client-react";
import { API_BASE_URL } from "./lib/api-url";
import App from "./App";
import "./index.css";

// Configure the remote backend URL for all generated API requests.
setBaseUrl(API_BASE_URL || null);

createRoot(document.getElementById("root")!).render(<App />);

// Installable app: register the service worker (it needs https or localhost).
if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
      // The app works without it; only installing and offline start are lost.
    });
  });
}
