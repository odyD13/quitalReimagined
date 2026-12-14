import { View, Text, FlatList } from 'react-native'
import React from 'react'
import { IChat, IUser } from '../types';
import ChatCard from './ChatCard';

export default function ContactsList({ user, chats }: { user: IUser, chats: IChat[] }) {
    return (
        <FlatList
            style={{ width: '100%' }}
            contentContainerStyle={{
                padding: 0,
                gap: 24,
                alignItems: 'center',
                marginTop: 20
            }}
            data={chats}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => {
                const otherParticipant = item.participants.find(
                    (p) => p.userID !== user?.id
                );
                return (
                    <ChatCard id={item._id} name={otherParticipant?.name} email={otherParticipant?.email} lastMessage={item.lastMessage.content} updatedAt={item.lastMessage.createdAt} />
                );
            }}
        />
    )
}