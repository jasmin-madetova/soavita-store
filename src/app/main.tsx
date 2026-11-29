import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { AppProviders } from "../app/providers/app-provider";
import { router } from "../routes/router";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </React.StrictMode>,
);
