import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import ItemsProvider from "./context/ItemsProvider.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ItemsProvider>
          <App />
        </ItemsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);