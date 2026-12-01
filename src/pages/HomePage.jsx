import { AppShell } from "@mantine/core";
import { Header } from "../components/Header.jsx";
import { ChannelList } from "../components/chat/ChannelList/ChannelList.jsx";
import { Chat } from "../components/chat/Chat/Chat.jsx";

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
        <Chat />
      </AppShell.Main>
    </AppShell>
  );
}
