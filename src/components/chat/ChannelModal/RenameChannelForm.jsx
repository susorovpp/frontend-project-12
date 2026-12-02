import { Alert, Button, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useChannelsQuery } from "../../../hooks/useChannelsQuery.js";
import { validateChannelName } from "./validators.js";
import { useRenameChannelMutation } from "../../../hooks/useRenameChannelMutation.js";

export const RenameChannelForm = ({ channelId, onClose }) => {
  const { mutate: renameChannel, isError, isPending } = useRenameChannelMutation();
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
        withAsterisk
        data-autofocus
        label="Новое название канала"
        placeholder="Введите новое название канала"
        key={form.key("channelNewName")}
        disabled={isPending}
        {...form.getInputProps("channelNewName")}
      />
      {isError && (
        <Alert color="red" title="Не удалось переиеновать канал" mt="md">
          Попробуйте ещё раз
        </Alert>
      )}
      <Group mt="lg" justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={isPending}>
          Отмена
        </Button>
        <Button type="submit" loading={isPending}>
          Переименовать
        </Button>
      </Group>
    </form>
  );
};
