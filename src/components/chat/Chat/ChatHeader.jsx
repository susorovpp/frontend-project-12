import { Box, Text } from "@mantine/core";

export const ChatHeader = ({ name, messageCount }) => {
  return (
    <Box bg="var(--mantine-color-default-hover)" p="md">
      <Text fw={700}># {name}</Text>

      <Text size="sm" c="dimmed">
        Сообщений: {messageCount}
      </Text>
    </Box>
  );
};
