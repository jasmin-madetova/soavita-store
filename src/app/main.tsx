import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { AppProviders } from "../app/providers/app-provider";
import { router } from "../routes/router";
import { ModalsProvider } from '@mantine/modals';
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "./index.css";
import { MantineProvider } from "@mantine/core";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
 <MantineProvider>
     <ModalsProvider>
      <AppProviders><RouterProvider router={router} /></AppProviders>
    </ModalsProvider>
 </MantineProvider>
  </React.StrictMode>,
);
