import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native'
import MessageInput from '../../components/MessageInput'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MessageBubble from '../../components/MessageBubble';
import ChatHeader from '../../components/ChatHeader';
import { io, type Socket } from 'socket.io-client';
import { useEffect, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { IMessage } from '../../types';
import { useUser } from '../../context/UserContext';
import { StatusBar } from 'expo-status-bar';

export default function ChatRoom() {
  const insets = useSafeAreaInsets();
  const { room } = useLocalSearchParams<{ room: string }>();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const { user } = useUser();
  const socketRef = useRef<Socket | null>(null);
  const listRef = useRef<FlatList<IMessage>>(null);

  const onSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newMessage: IMessage = {
      _id: Date.now().toString(),
      content: trimmed,
      sender: user?.name ?? '',
      createdAt: new Date().toISOString(),
    };

    socketRef.current?.emit("message", newMessage);
    setMessages((prev) => [...prev, newMessage]);
  };

  useEffect(() => {
    if (!room) return;

    const socket = io("http://10.0.2.2:8080", {
      transports: ["websocket"],
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
      socket.emit("chat:with", room);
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

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [room]);

  return (
    <View style={[styles.container, { marginTop: insets.top, marginBottom: insets.bottom }]}>
      <ChatHeader username={"manolo"} />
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
  },

  body: {
    flex: 12,
    overflow: 'hidden'
  },

  messages: {
    flex: 1,
  }


});
