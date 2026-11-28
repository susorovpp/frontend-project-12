import { AppShell, Flex } from "@mantine/core";
import { Header } from "../components/Header.jsx";
import { ChannelList } from "../components/chat/ChannelList.jsx";
import { ChatHeader } from "../components/chat/ChatHeader.jsx";
import { MessageList } from "../components/chat/MessageList.jsx";
import { MessageForm } from "../components/chat/MessageForm.jsx";

export default function HomePage() {
  return (
    <AppShell header={{ height: 60 }} navbar={{ width: 250, breakpoint: 0 }} padding={0}>
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <ChannelList />
      </AppShell.Navbar>

      <AppShell.Main>
        <Flex direction="column" h="calc(100dvh - 60px)">
          <ChatHeader name="general" messageCount={3} />

          <MessageList />

          <MessageForm />
        </Flex>
      </AppShell.Main>
    </AppShell>
  );
}
