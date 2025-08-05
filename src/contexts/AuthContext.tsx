import { createContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Session } from "@supabase/supabase-js";

type AuthContextType = {
    status: "authenticated" | "unauthenticated" | "loading";
    session: Session | null;
};

const AuthContext = createContext<AuthContextType>({
    status: "loading",
    session: null,
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [status, setStatus] = useState<"authenticated" | "unauthenticated" | "loading">("loading");
    const [session, setSession] = useState<Session | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setStatus(session ? "authenticated" : "unauthenticated");
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setStatus(session ? "authenticated" : "unauthenticated");
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    if (status === "loading") return null; // Don't render app until session is known

    return <AuthContext.Provider value={{ status, session }}>{children}</AuthContext.Provider>;
};

export { AuthProvider, AuthContext };
