import { ScrollArea, Stack, Text } from "@mantine/core";
import filter from "leo-profanity";

export const MessageList = ({ messages }) => (
  <ScrollArea flex={1} mih={0} p="md">
    <Stack gap="sm">
      {messages.map((message) => (
        <Text key={message.id}>
          <Text span fw={700}>
            {message.username}:{" "}
          </Text>
          <Text span>{filter.clean(message.body)}</Text>
        </Text>
      ))}
    </Stack>
  </ScrollArea>
);
