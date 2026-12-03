import { Box, Flex } from "@mantine/core";
import { ChannelList } from "../components/chat/ChannelList/ChannelList.jsx";
import { Chat } from "../components/chat/Chat/Chat.jsx";

export default function HomePage() {
  return (
    <Flex h="calc(100dvh - 60px)">
      <Box
        component="aside"
        w={250}
        style={{
          flexShrink: 0,
          borderRight: "1px solid var(--mantine-color-default-border)",
        }}
        p="md"
      >
        <ChannelList />
      </Box>

      <Box flex={1} miw={0}>
        <Chat />
      </Box>
    </Flex>
  );
}
