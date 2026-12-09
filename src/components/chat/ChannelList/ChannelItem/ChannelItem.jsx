import { Group, NavLink } from "@mantine/core";
import { ChannelMenu } from "./ChannelMenu.jsx";
import { useChatStore } from "../../../../stores/useChatStore.jsx";
import { MODAL_TYPES } from "../../constants.js";
import filter from "leo-profanity";

export const ChannelItem = ({ id, name, onClick, isRemovable }) => {
  const openModal = useChatStore((state) => state.openModal);

  return (
    <Group gap={4} wrap="nowrap">
      <NavLink
        component="button"
        type="button"
        label={`# ${filter.clean(name)}`}
        onClick={onClick}
        variant="filled"
        flex={1}
        miw={0}
      />
      {isRemovable && (
        <ChannelMenu
          onRename={() => openModal({ type: MODAL_TYPES.RENAME_CHANNEL, channelId: id })}
          onRemove={() => openModal({ type: MODAL_TYPES.REMOVE_CHANNEL, channelId: id })}
        />
      )}
    </Group>
  );
};
