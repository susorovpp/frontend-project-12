import { Box, Text } from "@mantine/core";
import { useTranslation } from "react-i18next";
import filter from "leo-profanity";

export const ChatHeader = ({ name, messageCount }) => {
  const { t } = useTranslation();

  return (
    <Box bg="var(--mantine-color-default-hover)" p="md">
      <Text component="h1" fw={700}>
        # {filter.clean(name)}
      </Text>

      <Text size="sm" c="dimmed">
        {t("messages.header.messageCount")}: {messageCount}
      </Text>
    </Box>
  );
};
