import { Box, Button, Group, TextInput } from "@mantine/core";

export const MessageForm = () => {
  return (
    <Box component="form" p="md">
      <Group gap="xs" wrap="nowrap">
        <TextInput flex={1} placeholder="Введите сообщение..." aria-label="Новое сообщение" />

        <Button type="submit">Отправить</Button>
      </Group>
    </Box>
  );
};
