import { ActionIcon, Group, ScrollArea, Stack, Text } from "@mantine/core";
import { ChannelItem } from "./ChannelItem.jsx";
import { useChannelsQuery } from "../../hooks/useChannelsQuery.js";

export const ChannelList = () => {
  const { data: channels = [] } = useChannelsQuery();
  console.log("channels", channels);
  return (
    <Stack h="100%" gap="md">
      <Group justify="space-between">
        <Text fw={700}>Каналы</Text>

        <ActionIcon variant="subtle" aria-label="Добавить канал">
          +
        </ActionIcon>
      </Group>

      <ScrollArea flex={1}>
        <Stack gap={4}>
          {channels.map((channel) => (
            <ChannelItem key={channel.id} name={channel.name} />
          ))}
        </Stack>
      </ScrollArea>
    </Stack>
  );
};
