import { ScrollArea, Stack, Text } from "@mantine/core";
import { useMessagesQuery } from "../../hooks/useMessagesQuery.js";

export const MessageList = () => {
  const { data: messages = [] } = useMessagesQuery();

  return (
    <ScrollArea flex={1} mih={0} p="md">
      <Stack gap="sm">
        {messages.map((message) => (
          <Text key={message.id}>
            <Text span fw={700}>
              {message.user}:{" "}
            </Text>
            {message.content}
          </Text>
        ))}
      </Stack>
    </ScrollArea>
  );
};
