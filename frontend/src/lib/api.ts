import type { IChat } from "../types";

export async function fetchSession() {
    const response = await fetch("http://10.0.2.2:8080/api/auth/session");

    const session = await response.json();

    return session;
}

export async function fetchLoginEmail(email: string, password: string) {
    const credentials = { email, password };

    const response = await fetch("http://10.0.2.2:8080/api/auth/sign-in/email", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Origin': 'http://localhost:8080'
        },
        body: JSON.stringify(credentials)
    });

    const data = await response.json();

    return data;
}

export async function fetchSignOut(token: string) {
    await fetch("http://10.0.2.2:8080/api/auth/sign-out", {
        method: "POST",
        headers: {
            'Origin': 'http://localhost:8080'
        },
    });
}

export async function fetchChats(): Promise<IChat[]> {
    const response = await fetch("http://10.0.2.2:8080/api/chats");

    if (!response.ok) {
        return [];
    }

    const chats: IChat[] = await response.json();

    return Array.isArray(chats) ? chats : [];
}

export async function createChat(email: string) {
    const bodyReq = { email };
    const response = await fetch("http://10.0.2.2:8080/api/chats", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Origin': 'http://localhost:8080'
        },
        body: JSON.stringify(bodyReq)
    });

    const data = await response.json();

    if (!response.ok) {
        console.log("createChat error:", response.status, data);
        return null;
    }

    return data;
}