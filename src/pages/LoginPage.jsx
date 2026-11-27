import {useForm} from "@mantine/form";
import {Alert, Button, Center, Container, Paper, PasswordInput, Stack, TextInput, Title} from "@mantine/core";
import apiRoutes from "../api/routes.js";
import {useNavigate} from "react-router-dom";
import {useAuthStore} from "../stores/useAuthStore.js";

export default function LoginPage() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login)

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            username: '',
            password: '',
        },
    });

    const handleSubmit = async (formData) =>  {
        try {
            const response = await fetch(apiRoutes.loginPath(), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            if (response.status === 401) {
                form.setFieldError('submitError', 'Invalid username or password');
                return
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            login(data.token)

            navigate('/', { replace: true });
        } catch (error) {
            console.error(error)

            form.setFieldError('submitError', 'Something went wrong. Please try again');
        }
    }

    return (
        <Center mih="100dvh">
            <Container size={420} w="100%">
                <Paper withBorder shadow="sm" p="xl" radius="md">
                    <form onSubmit={form.onSubmit(handleSubmit)}>
                        <Stack gap="md">
                            <Title order={2} ta="center">
                                Sign in
                            </Title>

                            <TextInput
                                withAsterisk
                                label="Username"
                                placeholder="Username"
                                key={form.key('username')}
                                {...form.getInputProps('username')}
                            />

                            <PasswordInput
                                withAsterisk
                                label="Password"
                                placeholder="Password"
                                key={form.key('password')}
                                {...form.getInputProps('password')}
                            />

                            {form.errors.submitError && (
                                <Alert color="red">
                                    {form.errors.submitError}
                                </Alert>
                            )}

                            <Button type="submit" loading={form.submitting} fullWidth>
                                Login
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            </Container>
        </Center>
    )
}