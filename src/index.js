import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import { ShopProvider } from "./ShopContext";
import AppRoutes from "./AppRoutes";
import ScrollToTop from "./ScrollToTop";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <ShopProvider>
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  </ShopProvider>
);
