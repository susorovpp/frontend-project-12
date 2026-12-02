import { hasLength } from "@mantine/form";

const validateLength = (value) =>
  hasLength({ min: 3, max: 20 }, "Значение должно иметь 3-20 символов")(value);

const hasDuplicateChannelName = (value, channels) =>
  channels.some((channel) => channel.name.trim().toLowerCase() === value.trim().toLowerCase());

export const validateChannelName = (value, channels) => {
  const lengthError = validateLength(value);

  if (lengthError) {
    return lengthError;
  }

  const hasDuplicate = hasDuplicateChannelName(value, channels);

  if (hasDuplicate) {
    return "Название канала уже используется";
  }

  return null;
};
