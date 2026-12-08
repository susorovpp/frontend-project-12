import { renameChannel } from "../api/channels.js";
import { useMutation } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { useTranslation } from "react-i18next";

export const useRenameChannelMutation = () => {
  const { t } = useTranslation();

  return useMutation({
    mutationFn: renameChannel,
    onSuccess: () => {
      notifications.show({
        color: "teal",
        message: t("notifications.success.channelRenamed"),
      });
    },
  });
};
