import { Alert, Button, Group, Stack, Text } from "@mantine/core";
import { useRemoveChannelMutation } from "../../../hooks/useRemoveChannelMutation.js";

export const RemoveChannelForm = ({ channelId, onClose }) => {
  const { mutate: removeChannel, isError, isPending } = useRemoveChannelMutation();

  const handleClick = () => {
    removeChannel(channelId, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <Stack gap="lg">
      <Stack gap="xs">
        <Text>Вы уверены, что хотите удалить канал?</Text>

        <Text size="sm" c="dimmed">
          Все сообщения канала также будут удалены. Это действие нельзя отменить.
        </Text>
      </Stack>

      {isError && (
        <Alert color="red" title="Не удалось удалить канал">
          Попробуйте ещё раз
        </Alert>
      )}

      <Group justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={isPending}>
          Отмена
        </Button>

        <Button color="red" loading={isPending} onClick={handleClick}>
          Удалить
        </Button>
      </Group>
    </Stack>
  );
};
