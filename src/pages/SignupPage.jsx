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

export const SignupPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      username: "",
      password: "",
      passwordConfirm: "",
    },
    validate: {
      username: hasLength({ min: 3, max: 20 }, "Значение должно иметь 3-20 символов"),
      password: hasLength({ min: 6 }, "Пароль должен содержать не менее 6 символов"),
      passwordConfirm: (value, values) =>
        value !== values.password ? "Пароли не совпадают" : null,
    },
  });

  const handleSubmit = async (formData) => {
    try {
      const { token, username } = await signupUser(formData);

      login(token, username);

      navigate("/", { replace: true });
    } catch (error) {
      console.error(error);

      form.setFieldError(
        "username",
        error.status === 409
          ? "Пользователь с таким именем уже существует"
          : "Something went wrong. Please try again",
      );
    }
  };

  return (
    <Center mih="calc(100dvh - 60px)">
      <Container size={420} w="100%">
        <Paper withBorder shadow="sm" p="xl" radius="md">
          <Stack gap="md" component="form" onSubmit={form.onSubmit(handleSubmit)}>
            <Title order={2} ta="center">
              Регистрация
            </Title>

            <TextInput
              withAsterisk
              label="Имя пользователя"
              placeholder="Имя пользователя"
              key={form.key("username")}
              {...form.getInputProps("username")}
            />

            <PasswordInput
              withAsterisk
              label="Пароль"
              placeholder="Пароль"
              key={form.key("password")}
              {...form.getInputProps("password")}
            />

            <PasswordInput
              withAsterisk
              label="Подтверждение пароля"
              placeholder="Подтверждение пароля"
              key={form.key("passwordConfirm")}
              {...form.getInputProps("passwordConfirm")}
            />

            {/*{form.errors.submitError && <Alert color="red">{form.errors.submitError}</Alert>}*/}

            <Button type="submit" loading={form.submitting} fullWidth>
              Зарегистрироваться
            </Button>
            <Text ta="center">
              Есть аккаунт?{" "}
              <Anchor component={Link} to="/login">
                Войти
              </Anchor>
            </Text>
          </Stack>
        </Paper>
      </Container>
    </Center>
  );
};
