import { ScrollArea, Stack, Text } from "@mantine/core";
import { useMessagesQuery } from "../../hooks/useMessagesQuery.js";
import { useChatStore } from "../../stores/useChatStore.jsx";
import { useShallow } from "zustand/react/shallow";

export const MessageList = () => {
  const { data: messages = [] } = useMessagesQuery();
  const filteredMessages = useChatStore(
    useShallow((state) =>
      messages.filter((message) => message.channelId === state.currentChannelId),
    ),
  );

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
