import { ScrollArea, Stack, Text } from "@mantine/core";

export const MessageList = () => {
  return (
    <ScrollArea flex={1} mih={0} p="md">
      <Stack gap="sm">
        <Text>
          <Text span fw={700}>
            admin:{" "}
          </Text>
          Всем привет!
        </Text>

        <Text>
          <Text span fw={700}>
            alex:{" "}
          </Text>
          Привет! Как дела?
        </Text>

        <Text>
          <Text span fw={700}>
            admin:{" "}
          </Text>
          Отлично!
        </Text>
      </Stack>
    </ScrollArea>
  );
};
