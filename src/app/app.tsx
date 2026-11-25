import { useEffect } from "react";
import { AppShell } from "@mantine/core";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "../components/layout/ui/header";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [pathname]);
  return null;
};

const App = () => (
  <AppShell header={{ height: 68 }}>
    <AppShell.Header><Header /></AppShell.Header>
    <AppShell.Main><ScrollToTop /><Outlet /></AppShell.Main>
  </AppShell>
);

export default App;
