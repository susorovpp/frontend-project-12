import { useMutation } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { useTranslation } from "react-i18next";
import { removeChannel } from "../api/channels.js";

export const useRemoveChannelMutation = () => {
  const { t } = useTranslation();

  return useMutation({
    mutationFn: removeChannel,
    onSuccess: () => {
      notifications.show({
        color: "teal",
        message: t("notifications.success.channelRemoved"),
      });
    },
  });
};
