import { ActionIcon, Group, ScrollArea, Stack, Text } from "@mantine/core";
import { ChannelItem } from "./ChannelItem/ChannelItem.jsx";
import { useChannelsQuery } from "../../../hooks/useChannelsQuery.js";
import { useChatStore } from "../../../stores/useChatStore.jsx";
import { ChannelModal } from "../ChannelModal/ChannelModal.jsx";
import { MODAL_TYPES } from "../constants.js";
import { useTranslation } from "react-i18next";

export const ChannelList = () => {
  const { t } = useTranslation();
  const { data: channels = [] } = useChannelsQuery();
  const setChannelId = useChatStore((state) => state.setChannelId);
  const openModal = useChatStore((state) => state.openModal);

  return (
    <Stack h="100%" gap="md">
      <Group justify="space-between">
        <Text fw={700}>{t("channels.title")}</Text>

        <ActionIcon
          variant="subtle"
          aria-label="+"
          aria-description={t("channels.addChannelButton")}
          onClick={() => openModal({ type: MODAL_TYPES.ADD_CHANNEL })}
        >
          +
        </ActionIcon>
      </Group>

      <ScrollArea flex={1}>
        <Stack gap={4}>
          {channels.map((channel) => (
            <ChannelItem
              key={channel.id}
              id={channel.id}
              name={channel.name}
              isRemovable={channel.removable}
              onClick={() => setChannelId(channel.id)}
            />
          ))}
        </Stack>
      </ScrollArea>

      <ChannelModal />
    </Stack>
  );
};
