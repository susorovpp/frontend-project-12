import { ActionIcon, Menu } from "@mantine/core";
import { DotsThreeOutlineVerticalIcon, PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";

export const ChannelMenu = ({ onRename, onRemove }) => {
  const { t } = useTranslation();

  return (
    <Menu shadow="md" width={200} position="bottom-start">
      <Menu.Target>
        <ActionIcon
          variant="subtle"
          color="gray"
          radius="xl"
          aria-label={t("channels.manageChannelButton")}
        >
          <DotsThreeOutlineVerticalIcon />
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item rightSection={<PencilSimpleIcon />} onClick={onRename}>
          {t("channels.renameChannelButton")}
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item rightSection={<TrashIcon />} color="red" onClick={onRemove}>
          {t("channels.removeChannelButton")}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
