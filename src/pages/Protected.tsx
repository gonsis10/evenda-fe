import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { api } from "../lib/api";

export default function Protected() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchUserMessage = async () => {
            try {
                const res = await api.get("/users/");
                console.log("API response:", res.data);
                setMessage(res.data.message);
            } catch (err: any) {
                console.error("API error:", err);
                setMessage("Failed to fetch: " + err.message);
            }
        };

        fetchUserMessage();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">🔐 Protected Page</h1>
            <p>API says: {message}</p>

            <button onClick={handleLogout} className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                Logout
            </button>
        </div>
    );
}
