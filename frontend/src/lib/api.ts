import type { IChat, IMessage } from "../types";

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

export async function fetchSignUpEmail(name: string, email: string, password: string) {
    const credentials = { name, email, password };

    const response = await fetch("http://10.0.2.2:8080/api/auth/sign-up/email", {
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

export async function fetchMessages(chatID: string): Promise<IMessage[]> {
    const response = await fetch(`http://10.0.2.2:8080/api/messages/${chatID}`);

    if (!response.ok) {
        return [];
    }

    const messages: IMessage[] = await response.json();

    return Array.isArray(messages) ? messages : [];
}

export async function createMessage(chatID: string, content: string): Promise<IMessage | null> {
    const response = await fetch(`http://10.0.2.2:8080/api/messages/${chatID}`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Origin': 'http://localhost:8080'
        },
        body: JSON.stringify({ content })
    });

    const data = await response.json();

    if (!response.ok) {
        console.log("createMessage error:", response.status, data);
        return null;
    }

    return data as IMessage;
}