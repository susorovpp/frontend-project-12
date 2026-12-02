import { useChatStore } from "../../../stores/useChatStore.jsx";
import { Modal, Text } from "@mantine/core";
import { AddChannelForm } from "./AddChannelForm.jsx";
import { RenameChannelForm } from "./RenameChannelForm.jsx";
import { RemoveChannelForm } from "./RemoveChannelForm.jsx";
import { MODAL_TYPES } from "../constants.js";

const MODAL_CONFIG = {
  [MODAL_TYPES.ADD_CHANNEL]: {
    title: "Добавить канал",
    component: AddChannelForm,
  },
  [MODAL_TYPES.RENAME_CHANNEL]: {
    title: "Переименовать канал",
    component: RenameChannelForm,
  },
  [MODAL_TYPES.REMOVE_CHANNEL]: {
    title: "Удалить канал",
    component: RemoveChannelForm,
  },
};

export const ChannelModal = () => {
  const modal = useChatStore((state) => state.modal);
  const closeModal = useChatStore((state) => state.closeModal);

  if (modal === null) {
    return null;
  }

  const { title, component: Component } = MODAL_CONFIG[modal.type];

  return (
    <Modal opened onClose={closeModal} title={<Text fw={700}>{title}</Text>}>
      <Component channelId={modal.channelId} onClose={closeModal} />
    </Modal>
  );
};
