import { StatusBar } from 'expo-status-bar';
import { TextInput, StyleSheet, Text, View, Button, Pressable, Modal, FlatList } from 'react-native';
import { useUser } from '../../context/UserContext';
import { useEffect, useState } from 'react';
import { createChat, fetchChats } from '../../lib/api';
import type { IChat, IUser } from '../../types';
import ChatCard from '../../components/ChatCard';
import Lucide from '@react-native-vector-icons/lucide';
import NewContactModal from '../../components/NewContactModal';
import ContactsList from '../../components/ContactsList';


export default function App() {
  const { user } = useUser();
  const [chats, setChats] = useState<IChat[]>([]);

  const getChats = async () => {
    const result = await fetchChats();
    setChats(result);
  };


  useEffect(() => {
    getChats();
  }, []);

  useEffect(() => {
    console.log("Chats:", JSON.stringify(chats, null, 2));
  }, [chats]);

  return (
    <View style={styles.container}>

      <ContactsList user={user as IUser} chats={chats}/>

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
