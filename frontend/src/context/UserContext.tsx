import React, { createContext, useContext, useState } from "react";
import { fetchSession, fetchSignOut } from "../lib/api";
import { IUser } from "../types";
import { getItemAsync, deleteItemAsync } from "expo-secure-store";

interface IUserContext {
    user: IUser | null;
    setUser: (user: IUser) => void;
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
        getItemAsync("token")
            .then(token => fetchSession())
            .then((session) => {
                console.log(session);
                if (session?.user)
                    setUser(session.user as IUser);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

    const logout = async () => {
        const token = await getItemAsync("token");
        await fetchSignOut(token ?? "");
        await deleteItemAsync("token");
        setUser(null);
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