import { Alert, Button, Group, Stack, TextInput } from "@mantine/core";
import { useCreateMessageMutation } from "../../hooks/useCreateMessageMutation.js";
import { useForm } from "@mantine/form";
import { useChatStore } from "../../stores/useChatStore.jsx";
import { useAuthStore } from "../../stores/useAuthStore.js";

export const MessageForm = () => {
  const { mutate: createMessage, isError, isPending } = useCreateMessageMutation();
  const channelId = useChatStore((state) => state.currentChannelId);
  const username = useAuthStore((state) => state.username);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      message: "",
    },
    validate: {
      message: (value) => (value.trim().length === 0 ? "Сообщение не может быть пустым" : null),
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
        onSuccess: () => {
          form.reset();
        },
      },
    );
  };

  return (
    <Stack p="md" gap="md" component="form" onSubmit={form.onSubmit(handleSubmit)}>
      {isError && (
        <Alert color="red" title="Ошибка при отправке сообщения">
          Не удалось отправить сообщение. Попробуйте ещё раз
        </Alert>
      )}
      <Group gap="xs" wrap="nowrap" align="flex-start">
        <TextInput
          flex={1}
          placeholder="Введите сообщение..."
          aria-label="Новое сообщение"
          key={form.key("message")}
          disabled={isPending}
          {...form.getInputProps("message")}
        />
        <Button type="submit" loading={isPending}>
          Отправить
        </Button>
      </Group>
    </Stack>
  );
};
