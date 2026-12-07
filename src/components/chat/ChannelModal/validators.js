import { hasLength } from "@mantine/form";

const validateLength = (value) =>
  hasLength({ min: 3, max: 20 }, "validation.channelNameLength")(value);

const hasDuplicateChannelName = (value, channels) =>
  channels.some((channel) => channel.name.trim().toLowerCase() === value.trim().toLowerCase());

export const validateChannelName = (value, channels) => {
  const lengthError = validateLength(value);

  if (lengthError) {
    return lengthError;
  }

  const hasDuplicate = hasDuplicateChannelName(value, channels);

  if (hasDuplicate) {
    return "validation.channelNameUnique";
  }

  return null;
};
