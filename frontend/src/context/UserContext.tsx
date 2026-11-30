import React, { createContext, useContext, useState } from "react";
import { fetchSession } from "../lib/api";
import { IUser } from "../types";
import { getItemAsync } from "expo-secure-store";


interface IUserContext {
    user: IUser | null;
    setUser: (user: IUser) => void;
    isLoading: boolean;
}

const UserContext = createContext<IUserContext>({
    user: null,
    setUser: () => { },
    isLoading: true
});

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<IUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    React.useEffect(() => {
        getItemAsync("token")
            .then(token => fetchSession(token as string))  // 👈 retornar la Promise
            .then((session) => {
                console.log(session);
                if (session?.user)
                    setUser(session.user as IUser);
            })
            .finally(() => {
                setIsLoading(false);  // ahora sí corre al final de todo
            });
    }, []);

    return (
        <UserContext.Provider value={{ user, setUser, isLoading }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}