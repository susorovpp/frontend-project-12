import { Alert, Button, Group, Stack, TextInput } from "@mantine/core";
import { useCreateMessageMutation } from "../../../hooks/useCreateMessageMutation.js";
import { useForm } from "@mantine/form";
import { useChatStore } from "../../../stores/useChatStore.jsx";
import { useAuthStore } from "../../../stores/useAuthStore.js";
import { useTranslation } from "react-i18next";
import { isNetworkError } from "../../../lib/notifications.js";

export const MessageForm = () => {
  const { t } = useTranslation();
  const { mutate: createMessage, error, isError, isPending } = useCreateMessageMutation();
  const channelId = useChatStore((state) => state.currentChannelId);
  const username = useAuthStore((state) => state.username);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      message: "",
    },
    validate: {
      message: (value) => (value.trim().length === 0 ? "validation.isNotEmptyMessage" : null),
    },
  });

  const handleSubmit = (formData) => {
    createMessage(
      {
        body: formData.message,
        channelId,
        username,
      },
      {
        onSuccess: () => form.reset(),
      },
    );
  };

  return (
    <Stack p="md" gap="md" component="form" onSubmit={form.onSubmit(handleSubmit)}>
      {isError && !isNetworkError(error) && (
        <Alert color="red" title={t("messages.alert.title")}>
          {t("messages.alert.text")}
        </Alert>
      )}
      <Group gap="xs" wrap="nowrap" align="flex-start">
        <TextInput
          {...form.getInputProps("message")}
          flex={1}
          placeholder={t("messages.newMessagePlaceholder")}
          aria-label={t("messages.ariaLabel")}
          key={form.key("message")}
          disabled={isPending}
          error={t(form.errors.message)}
        />
        <Button type="submit" loading={isPending}>
          {t("messages.sendButton")}
        </Button>
      </Group>
    </Stack>
  );
};
