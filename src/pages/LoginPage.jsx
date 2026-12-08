import { useForm } from "@mantine/form";
import {
  Alert,
  Anchor,
  Button,
  Center,
  Container,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore.js";
import { loginUser } from "../api/auth.js";
import { useTranslation } from "react-i18next";
import { isNetworkError, showNetworkError } from "../lib/notifications.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const login = useAuthStore((state) => state.login);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      username: "",
      password: "",
    },
  });

  const handleSubmit = async (formData) => {
    try {
      const { token, username } = await loginUser(formData);

      login(token, username);

      navigate("/", { replace: true });
    } catch (error) {
      if (isNetworkError(error)) {
        form.clearFieldError("submitError");
        showNetworkError();
        return;
      }

      console.error(error);

      form.setFieldError(
        "submitError",
        error.status === 401 ? "login.errors.unauthorized" : "login.errors.unexpected",
      );
    }
  };

  return (
    <Center mih="calc(100dvh - 60px)">
      <Container size={420} w="100%">
        <Paper withBorder shadow="sm" p="xl" radius="md">
          <Stack gap="md" component="form" onSubmit={form.onSubmit(handleSubmit)}>
            <Title order={2} ta="center">
              {t("login.title")}
            </Title>

            <TextInput
              withAsterisk
              label={t("login.username")}
              placeholder={t("login.username")}
              key={form.key("username")}
              {...form.getInputProps("username")}
            />

            <PasswordInput
              withAsterisk
              label={t("login.password")}
              placeholder={t("login.password")}
              key={form.key("password")}
              {...form.getInputProps("password")}
            />

            {form.errors.submitError && <Alert color="red">{t(form.errors.submitError)}</Alert>}

            <Button type="submit" loading={form.submitting} fullWidth>
              {t("login.submit")}
            </Button>
            <Text ta="center">
              {t("login.navigation.noAccount")}{" "}
              <Anchor component={Link} to="/signup">
                {t("login.navigation.signup")}
              </Anchor>
            </Text>
          </Stack>
        </Paper>
      </Container>
    </Center>
  );
}
