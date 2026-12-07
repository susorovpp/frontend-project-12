import { useChatStore } from "../../../stores/useChatStore.jsx";
import { Modal, Text } from "@mantine/core";
import { AddChannelForm } from "./AddChannelForm.jsx";
import { RenameChannelForm } from "./RenameChannelForm.jsx";
import { RemoveChannelForm } from "./RemoveChannelForm.jsx";
import { MODAL_TYPES } from "../constants.js";
import { useTranslation } from "react-i18next";

const MODAL_CONFIG = {
  [MODAL_TYPES.ADD_CHANNEL]: {
    title: "modals.addChannel.title",
    component: AddChannelForm,
  },
  [MODAL_TYPES.RENAME_CHANNEL]: {
    title: "modals.renameChannel.title",
    component: RenameChannelForm,
  },
  [MODAL_TYPES.REMOVE_CHANNEL]: {
    title: "modals.removeChannel.title",
    component: RemoveChannelForm,
  },
};

export const ChannelModal = () => {
  const modal = useChatStore((state) => state.modal);
  const closeModal = useChatStore((state) => state.closeModal);
  const { t } = useTranslation();

  if (modal === null) {
    return null;
  }

  const { title, component: Component } = MODAL_CONFIG[modal.type];

  return (
    <Modal opened onClose={closeModal} title={<Text fw={700}>{t(title)}</Text>}>
      <Component channelId={modal.channelId} onClose={closeModal} />
    </Modal>
  );
};
