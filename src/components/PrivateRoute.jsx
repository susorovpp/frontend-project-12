import {useAuthStore} from "../stores/useAuthStore.js";
import {Navigate, Outlet} from "react-router-dom";

export const PrivateRoute = () => {
	const token = useAuthStore((state) => state.token);

	if (!token) {
		return <Navigate to="/login" replace />;
	}

	return <Outlet />;
}