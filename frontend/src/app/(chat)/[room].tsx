import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native'
import MessageInput from '../../components/MessageInput'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MessageBubble from '../../components/MessageBubble';
import ChatHeader from '../../components/ChatHeader';
import type { Socket } from 'socket.io-client';
import { useEffect, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { IMessage } from '../../types';
import { useUser } from '../../context/UserContext';
import { StatusBar } from 'expo-status-bar';
import { createMessage, fetchMessages } from '../../lib/api';
import { getAuthToken } from '../../lib/auth-storage';
import { createChatSocket } from '../../lib/socket';

export default function ChatRoom() {
  const insets = useSafeAreaInsets();
  const { user } = useUser();
  const { room, name, email } = useLocalSearchParams<{
    room: string;
    name: string;
    email: string;
  }>();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [isOnline, setIsOnline] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const listRef = useRef<FlatList<IMessage>>(null);

  const onSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || !room) return;

    const tempId = Date.now().toString();
    const newMessage: IMessage = {
      _id: tempId,
      content: trimmed,
      sender: user?.name ?? '',
      createdAt: new Date().toISOString(),
    };

    socketRef.current?.emit("message", newMessage);
    setMessages((prev) => [...prev, newMessage]);

    createMessage(room, trimmed).then((savedMessage) => {
      if (!savedMessage) return;
      setMessages((prev) =>
        prev.map((msg) => (msg._id === tempId ? savedMessage : msg))
      );
    });
  };

  useEffect(() => {
    if (!room) return;

    let cancelled = false;
    let activeSocket: Socket | null = null;

    fetchMessages(room).then((existingMessages) => {
      if (!cancelled) {
        setMessages(existingMessages);
      }
    });

    getAuthToken().then((token) => {
      if (cancelled) return;

      const socket = createChatSocket({
        email: user?.email,
        token,
      });
      activeSocket = socket;
      socketRef.current = socket;

      socket.on("connect", () => {
        socket.emit("chat:with", room);
        if (email) { // esto es para detectar el estado del otro cuando YO ME CONECTO AL CHAT
          socket.emit("user:check", email, (online: boolean) => {
            setIsOnline(online);
          });
        }
      });

      socket.on("user:status", (payload: { email: string; online: boolean }) => { //esto es un evento para cuando yo ya estaba conectado de antes y el otro se CONECTA para actualizarse el estado a online
        if (payload.email === email) {
          setIsOnline(payload.online);
        }
      });

      socket.on("connect_error", (err) => {
        console.log("Socket connect_error:", err.message);
      });

      socket.on("disconnect", (reason) => {
        console.log("Socket disconnected:", reason);
      });

      socket.on("message", (incoming: IMessage) => {
        setMessages((prev) => [...prev, incoming]);
      });
    });

    return () => {
      cancelled = true;
      activeSocket?.disconnect();
      socketRef.current = null;
    };
  }, [room, email, user?.email]);

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ChatHeader username={name} isOnline={isOnline} />
      <View style={styles.body}>
        <FlatList
          ref={listRef}
          style={styles.messages}
          contentContainerStyle={{
            paddingTop: 20,
            paddingBottom: 12,
          }}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          onLayout={() => listRef.current?.scrollToEnd({ animated: false })}
          data={messages}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => {

            return (
              <MessageBubble content={item.content} writenBy={item.sender === user?.name ? 'you' : 'other'} />
            );
          }}
        />

        {/* <ScrollView style={styles.messages}>
        </ScrollView> */}


        <MessageInput onSend={onSend} />
      </View>

      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fafafa'
  },

  body: {
    flex: 12,
    overflow: 'hidden'
  },

  messages: {
    flex: 1,
  }


});
