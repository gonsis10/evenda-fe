import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import SigninPage from "./pages/SigninPage";
import SignupPage from "./pages/SignupPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { HomeNavbar } from "./components/home/HomeNavbar";
import Protected from "./pages/Protected";

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<Home />} />
                <Route path="/signin" element={<SigninPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/test" element={<Protected />} />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<HomeNavbar />}>
                        <Route path="/home" element={<Home />} />
                        <Route path="/discover" element={<Home />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
