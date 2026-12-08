import { notifications } from "@mantine/notifications";
import { i18nextInstance } from "./i18n.js";

export const isNetworkError = (error) => error?.code === "NETWORK_ERROR";

export const showNetworkError = () => {
  notifications.show({
    id: "network-error",
    color: "red",
    title: i18nextInstance.t("notifications.errors.network.title"),
    message: i18nextInstance.t("notifications.errors.network.message"),
  });
};

export const showLoadDataError = () => {
  notifications.show({
    color: "red",
    title: i18nextInstance.t("notifications.errors.loadData.title"),
    message: i18nextInstance.t("notifications.errors.loadData.message"),
  });
};
