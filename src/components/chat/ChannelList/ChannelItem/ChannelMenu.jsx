import { ActionIcon, Menu } from "@mantine/core";
import { DotsThreeOutlineVerticalIcon, PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";

export const ChannelMenu = ({ onRename, onRemove }) => (
  <Menu shadow="md" width={200} position="bottom-start">
    <Menu.Target>
      <ActionIcon variant="subtle" color="gray" radius="xl" aria-label="Settings">
        <DotsThreeOutlineVerticalIcon />
      </ActionIcon>
    </Menu.Target>

    <Menu.Dropdown>
      <Menu.Item rightSection={<PencilSimpleIcon />} onClick={onRename}>
        Переименовать
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item rightSection={<TrashIcon />} color="red" onClick={onRemove}>
        Удалить
      </Menu.Item>
    </Menu.Dropdown>
  </Menu>
);
