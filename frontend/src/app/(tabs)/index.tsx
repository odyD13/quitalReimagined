import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useUser } from '../../context/UserContext';
import { useEffect, useState } from 'react';
import { fetchChats } from '../../lib/api';
import type { IChat } from '../../types';
import Lucide from '@react-native-vector-icons/lucide';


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
      {/* <Text>Hola, {user?.name}!</Text> */}
      {/* <FlatList
        data={chats}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const otherParticipant = item.participants.find(
            (p) => p.userID !== user?.id
          );
          return (
            <View style={styles.chatItem}>
              <Text>{otherParticipant?.name ?? "Unknown user"}</Text>
            </View>
          );
        }}
      /> */}

      <View style={styles.chatItem}>
        <Lucide size={40} name="circle-user-round"  />
        <Text>Username</Text>
        
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatItem: {
    padding: 12,
  },
});
