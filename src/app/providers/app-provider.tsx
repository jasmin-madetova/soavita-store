import type { PropsWithChildren } from "react";
import { MantineProvider, createTheme } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const theme = createTheme({
  primaryColor: "dark",
  fontFamily: "Arial, sans-serif",
  headings: { fontFamily: "Arial, sans-serif", fontWeight: "700" },
  defaultRadius: "md",
});

export const AppProviders = ({ children }: PropsWithChildren) => (
  <QueryClientProvider client={queryClient}>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <Notifications position="top-right" autoClose={1500}/>
      <ModalsProvider labels={{ confirm: "Подтвердить", cancel: "Отмена" }}>
        {children}
      </ModalsProvider>
    </MantineProvider>
  </QueryClientProvider>
);
