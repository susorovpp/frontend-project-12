import { AppShell } from "@mantine/core";
import { Header } from "../components/Header.jsx";
import { Outlet } from "react-router-dom";

export const AppLayout = () => (
  <AppShell header={{ height: 60 }} padding={0}>
    <AppShell.Header>
      <Header />
    </AppShell.Header>
    <AppShell.Main>
      <Outlet />
    </AppShell.Main>
  </AppShell>
);
