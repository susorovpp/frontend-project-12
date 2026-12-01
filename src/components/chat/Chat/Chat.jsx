import { Flex } from "@mantine/core";
import { ChatHeader } from "./ChatHeader.jsx";
import { MessageList } from "./MessageList.jsx";
import { MessageForm } from "./MessageForm.jsx";
import { useMessagesQuery } from "../../../hooks/useMessagesQuery.js";
import { useChatStore } from "../../../stores/useChatStore.jsx";
import { useChannelsQuery } from "../../../hooks/useChannelsQuery.js";

export const Chat = () => {
  const { data: messages = [] } = useMessagesQuery();
  const { data: channels = [] } = useChannelsQuery();

  const currentChannelId = useChatStore((state) => state.currentChannelId);

  const channelName = channels.find((channel) => channel.id === currentChannelId)?.name;

  const filteredMessages = messages.filter((message) => message.channelId === currentChannelId);

  return (
    <Flex direction="column" h="calc(100dvh - 60px)">
      <ChatHeader name={channelName} messageCount={filteredMessages.length} />

      <MessageList messages={filteredMessages} />

      <MessageForm />
    </Flex>
  );
};
