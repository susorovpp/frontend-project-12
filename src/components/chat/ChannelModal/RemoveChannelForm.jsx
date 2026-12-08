import { Alert, Button, Group, Stack, Text } from "@mantine/core";
import { useRemoveChannelMutation } from "../../../hooks/useRemoveChannelMutation.js";
import { useTranslation } from "react-i18next";
import { isNetworkError } from "../../../lib/notifications.js";

export const RemoveChannelForm = ({ channelId, onClose }) => {
  const { t } = useTranslation();

  const { mutate: removeChannel, error, isError, isPending } = useRemoveChannelMutation();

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
        <Text>{t("modals.removeChannel.confirmationMessageTitle")}</Text>

        <Text size="sm" c="dimmed">
          {t("modals.removeChannel.confirmationMessageText")}
        </Text>
      </Stack>

      {isError && !isNetworkError(error) && (
        <Alert color="red" title={t("modals.removeChannel.alert.title")}>
          {t("modals.removeChannel.alert.text")}
        </Alert>
      )}

      <Group justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={isPending}>
          {t("modals.removeChannel.cancelButton")}
        </Button>

        <Button color="red" loading={isPending} onClick={handleClick}>
          {t("modals.removeChannel.submitButton")}
        </Button>
      </Group>
    </Stack>
  );
};
