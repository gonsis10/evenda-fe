import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";

export const ProtectedRoute = () => {
    const { status } = useAuth();

    if (status === "unauthenticated") return <Navigate to="/signin" replace />;

    return <Outlet />; // Authenticated
};
