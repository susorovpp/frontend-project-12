import { ScrollArea, Stack, Text } from "@mantine/core";
import { useMessagesQuery } from "../../hooks/useMessagesQuery.js";
import { useChatStore } from "../../stores/useChatStore.jsx";

export const MessageList = () => {
  const { data: messages = [] } = useMessagesQuery();
  const currentChannelId = useChatStore((state) => state.currentChannelId);
  const filteredMessages = messages.filter((message) => message.channelId === currentChannelId);

  return (
    <ScrollArea flex={1} mih={0} p="md">
      <Stack gap="sm">
        {filteredMessages.map((message) => (
          <Text key={message.id}>
            <Text span fw={700}>
              {message.username}:{" "}
            </Text>
            {message.body}
          </Text>
        ))}
      </Stack>
    </ScrollArea>
  );
};
