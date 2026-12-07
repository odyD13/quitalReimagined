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
    photo?: string | null;
}

export interface IChat {
    _id: string;
    participants: IParticipant[];
    lastMessage: {
        content: string;
        sender: string;
        createdAt: string;
    }
}