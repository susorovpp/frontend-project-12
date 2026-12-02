import { Alert, Button, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useCreateChannelMutation } from "../../../hooks/useCreateChannelMutation.js";
import { useChannelsQuery } from "../../../hooks/useChannelsQuery.js";
import { useChatStore } from "../../../stores/useChatStore.jsx";
import { validateChannelName } from "./validators.js";

export const AddChannelForm = ({ onClose }) => {
  const { mutate: createChannel, isError, isPending } = useCreateChannelMutation();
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
        withAsterisk
        data-autofocus
        label="Название канала"
        placeholder="Название канала"
        key={form.key("newChannelName")}
        disabled={isPending}
        {...form.getInputProps("newChannelName")}
      />
      {isError && (
        <Alert color="red" title="Не удалось создать канал" mt="md">
          Попробуйте ещё раз
        </Alert>
      )}
      <Group mt="lg" justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={isPending}>
          Отмена
        </Button>
        <Button type="submit" loading={isPending}>
          Добавить
        </Button>
      </Group>
    </form>
  );
};
