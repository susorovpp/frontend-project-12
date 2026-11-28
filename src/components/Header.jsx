import { Button, Group, Title } from "@mantine/core";
import { useAuthStore } from "../stores/useAuthStore.js";

export const Header = () => {
  const logout = useAuthStore((state) => state.logout);

  return (
    <Group h="100%" px="md" justify="space-between">
      <Title order={3}>Hexlet Chat</Title>
      <Button onClick={logout}>Выйти</Button>
    </Group>
  );
};
