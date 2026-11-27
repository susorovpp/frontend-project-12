import {useForm} from "@mantine/form";

export default function LoginPage() {
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            userName: '',
            password: '',
        },
    });

    return (
        <form onSubmit={form.onSubmit((values) => console.log(values))}>
            <label>
                User:
                <input
                    type="text"
                    placeholder="User"
                    key={form.key('userName')}
                    {...form.getInputProps('userName')}
                />
            </label>
            <label>
                Password:
                <input
                    type="password"
                    placeholder="Password"
                    key={form.key('password')}
                    {...form.getInputProps('password')}
                />
            </label>
            <button type="submit">Login</button>
        </form>
    )
}