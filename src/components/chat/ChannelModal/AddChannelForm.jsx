import { Alert, Button, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useCreateChannelMutation } from "../../../hooks/useCreateChannelMutation.js";
import { useChannelsQuery } from "../../../hooks/useChannelsQuery.js";
import { useChatStore } from "../../../stores/useChatStore.jsx";
import { validateChannelName } from "./validators.js";
import { useTranslation } from "react-i18next";
import { isNetworkError } from "../../../lib/notifications.js";

export const AddChannelForm = ({ onClose }) => {
  const { t } = useTranslation();
  const { mutate: createChannel, error, isError, isPending } = useCreateChannelMutation();
  const { data: channels = [] } = useChannelsQuery();
  const setChannelId = useChatStore((state) => state.setChannelId);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      newChannelName: "",
    },
    validate: {
      newChannelName: (value) => validateChannelName(value, channels),
    },
  });

  const handleSubmit = (formData) => {
    createChannel(formData.newChannelName, {
      onSuccess: (channel) => {
        setChannelId(channel.id);

        onClose();
      },
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <TextInput
        {...form.getInputProps("newChannelName")}
        withAsterisk
        data-autofocus
        label={t("modals.addChannel.channelName")}
        placeholder={t("modals.addChannel.channelName")}
        key={form.key("newChannelName")}
        disabled={isPending}
        error={t(form.errors.newChannelName)}
      />
      {isError && !isNetworkError(error) && (
        <Alert color="red" title={t("modals.addChannel.alert.title")} mt="md">
          {t("modals.addChannel.alert.text")}
        </Alert>
      )}
      <Group mt="lg" justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={isPending}>
          {t("modals.addChannel.cancelButton")}
        </Button>
        <Button type="submit" loading={isPending}>
          {t("modals.addChannel.submitButton")}
        </Button>
      </Group>
    </form>
  );
};
