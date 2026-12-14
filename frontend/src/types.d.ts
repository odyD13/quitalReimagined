export interface IUser {
    id: string;
    name: string;
    email: string;
    emailVerified: string;
    createdAt: string;
    updatedAt: string;
}

export interface IParticipant {
    userID: string;
    name: string;
    email: string;
    photo?: string | null;
}

export interface IMessage {
    _id: string;
    content: string;
    sender: string;
    createdAt: string;
}

export interface IChat {
    _id: string;
    participants: IParticipant[];
    lastMessage: IMessage;
}