import { Alert, Button, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useChannelsQuery } from "../../../hooks/useChannelsQuery.js";
import { validateChannelName } from "./validators.js";
import { useRenameChannelMutation } from "../../../hooks/useRenameChannelMutation.js";
import { useTranslation } from "react-i18next";
import { isNetworkError } from "../../../lib/notifications.js";

export const RenameChannelForm = ({ channelId, onClose }) => {
  const { t } = useTranslation();
  const { mutate: renameChannel, error, isError, isPending } = useRenameChannelMutation();
  const { data: channels = [] } = useChannelsQuery();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      channelNewName: channels.find((channel) => channel.id === channelId)?.name || "",
    },
    validate: {
      channelNewName: (value) => validateChannelName(value, channels),
    },
  });

  const handleSubmit = (formData) => {
    renameChannel(
      {
        id: channelId,
        name: formData.channelNewName,
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <TextInput
        {...form.getInputProps("channelNewName")}
        withAsterisk
        data-autofocus
        label={t("modals.renameChannel.channelName")}
        placeholder={t("modals.renameChannel.channelName")}
        key={form.key("channelNewName")}
        disabled={isPending}
        error={t(form.errors.channelNewName)}
      />
      {isError && !isNetworkError(error) && (
        <Alert color="red" title={t("modals.renameChannel.alert.text")} mt="md">
          {t("modals.renameChannel.alert.text")}
        </Alert>
      )}
      <Group mt="lg" justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={isPending}>
          {t("modals.renameChannel.cancelButton")}
        </Button>
        <Button type="submit" loading={isPending}>
          {t("modals.renameChannel.submitButton")}
        </Button>
      </Group>
    </form>
  );
};
