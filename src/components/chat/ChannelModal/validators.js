import { hasLength } from "@mantine/form";

export const validateLength = (minLength, maxLength) =>
  hasLength({ min: minLength, max: maxLength }, "Значение должно иметь 3-20 символов");

export const validateUniqueChannelName = (value, channels) =>
  channels.some((channel) => channel.name.trim().toLowerCase() === value.trim().toLowerCase());
