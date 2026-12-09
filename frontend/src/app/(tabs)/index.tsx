import { StatusBar } from 'expo-status-bar';
import { TextInput, StyleSheet, Text, View, Button, Pressable, Modal, FlatList } from 'react-native';
import { useUser } from '../../context/UserContext';
import { useEffect, useMemo, useState } from 'react';
import { createChat, fetchChats } from '../../lib/api';
import type { IChat, IUser } from '../../types';
import ChatCard from '../../components/ChatCard';
import Lucide from '@react-native-vector-icons/lucide';
import NewContactModal from '../../components/NewContactModal';
import ContactsList from '../../components/ContactsList';
import SearchChat from '../../components/SearchChat';


export default function App() {
  const { user } = useUser();

  const [search, setSearch] = useState("");
  const [rawChats, setRawChats] = useState<IChat[]>([]);

  const getChats = async () => {
    const result = await fetchChats();
    setRawChats(result);
  };

  const filteredChats = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return rawChats;

    return rawChats.filter((chat) =>
      chat.participants.some(
        (participant) =>
          participant.userID !== user?.id &&
          participant.name.toLowerCase().includes(query)
      )
    );
  }, [rawChats, search, user?.id]);

  useEffect(() => {
    getChats();
  }, []);

  useEffect(() => {
    console.log("Chats:", JSON.stringify(rawChats, null, 2));
  }, [rawChats]);

  return (
    <View style={styles.container}>

      <SearchChat search={search} setSearch={setSearch} />

      <ContactsList user={user as IUser} chats={filteredChats} />

      <NewContactModal getChats={getChats} />

      <StatusBar style="auto" />
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
  },


});
