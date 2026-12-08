import {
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
import { hasLength, useForm } from "@mantine/form";
import { signupUser } from "../api/auth.js";
import { useAuthStore } from "../stores/useAuthStore.js";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { isNetworkError, showNetworkError } from "../lib/notifications.js";

export const SignupPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const login = useAuthStore((state) => state.login);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      username: "",
      password: "",
      passwordConfirm: "",
    },
    validate: {
      username: hasLength({ min: 3, max: 20 }, "signup.errors.usernameLength"),
      password: hasLength({ min: 6 }, "signup.errors.passwordLength"),
      passwordConfirm: (value, values) =>
        value !== values.password ? "signup.errors.passwordsMustMatch" : null,
    },
  });

  const handleSubmit = async (formData) => {
    try {
      const { token, username } = await signupUser(formData);

      login(token, username);

      navigate("/", { replace: true });
    } catch (error) {
      if (isNetworkError(error)) {
        form.clearFieldError("username");
        showNetworkError();
        return;
      }

      console.error(error);

      form.setFieldError(
        "username",
        error.status === 409 ? "signup.errors.conflict" : "signup.errors.unexpected",
      );
    }
  };

  return (
    <Center mih="calc(100dvh - 60px)">
      <Container size={420} w="100%">
        <Paper withBorder shadow="sm" p="xl" radius="md">
          <Stack gap="md" component="form" onSubmit={form.onSubmit(handleSubmit)}>
            <Title order={2} ta="center">
              {t("signup.title")}
            </Title>

            <TextInput
              {...form.getInputProps("username")}
              withAsterisk
              label={t("signup.username")}
              placeholder={t("signup.username")}
              key={form.key("username")}
              error={t(form.errors.username)}
            />

            <PasswordInput
              {...form.getInputProps("password")}
              withAsterisk
              label={t("signup.password")}
              placeholder={t("signup.password")}
              key={form.key("password")}
              error={t(form.errors.password)}
            />

            <PasswordInput
              {...form.getInputProps("passwordConfirm")}
              withAsterisk
              label={t("signup.confirmPassword")}
              placeholder={t("signup.confirmPassword")}
              key={form.key("passwordConfirm")}
              error={t(form.errors.passwordConfirm)}
            />

            <Button type="submit" loading={form.submitting} fullWidth>
              {t("signup.submit")}
            </Button>
            <Text ta="center">
              {t("signup.navigation.hasAccount")}{" "}
              <Anchor component={Link} to="/login">
                {t("signup.navigation.login")}
              </Anchor>
            </Text>
          </Stack>
        </Paper>
      </Container>
    </Center>
  );
};
