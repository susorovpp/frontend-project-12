import { Anchor, Button, Group, Title } from "@mantine/core";
import { useAuthStore } from "../stores/useAuthStore.js";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const Header = () => {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => Boolean(state.token));
  const logout = useAuthStore((state) => state.logout);

  return (
    <Group h="100%" px="md" justify="space-between">
      <Anchor c="var(--mantine-color-text)" component={Link} to="/" underline="never">
        <Title order={3}>Hexlet Chat</Title>
      </Anchor>
      {isAuthenticated && <Button onClick={logout}>{t("header.logoutButton")}</Button>}
    </Group>
  );
};
