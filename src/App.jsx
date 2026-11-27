import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import {MantineProvider} from "@mantine/core";
import '@mantine/core/styles.css';
import {PrivateRoute} from "./components/PrivateRoute.jsx";

function App() {
    return (
        <MantineProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<PrivateRoute />}>
                        <Route path="/" element={<HomePage />} />
                    </Route>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </BrowserRouter>
        </MantineProvider>
    );
}

export default App
