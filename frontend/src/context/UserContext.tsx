import React, { createContext, useContext, useState } from "react";
import { fetchSession, fetchSignOut } from "../lib/api";
import { clearAuthToken, getAuthToken } from "../lib/auth-storage";
import { IUser } from "../types";

interface IUserContext {
    user: IUser | null;
    setUser: (user: IUser | null) => void;
    isLoading: boolean;
    logout: () => Promise<void>;
}

const UserContext = createContext<IUserContext>({
    user: null,
    setUser: () => { },
    isLoading: true,
    logout: async () => { },
});

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<IUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    React.useEffect(() => {
        getAuthToken()
            .then((token) => fetchSession(token))
            .then(async (session) => {
                if (session?.user) {
                    setUser(session.user as IUser);
                } else {
                    await clearAuthToken();
                }
            })
            .catch((error) => {
                console.log("Failed to restore session:", error);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

    const logout = async () => {
        const token = await getAuthToken();
        try {
            await fetchSignOut(token);
        } finally {
            await clearAuthToken();
            setUser(null);
        }
    };

    return (
        <UserContext.Provider value={{ user, setUser, isLoading, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}
