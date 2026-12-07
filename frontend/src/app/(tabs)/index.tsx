import { StatusBar } from 'expo-status-bar';
import { TextInput, StyleSheet, Text, View, Button, Pressable, Modal, FlatList } from 'react-native';
import { useUser } from '../../context/UserContext';
import { useEffect, useState } from 'react';
import { createChat, fetchChats } from '../../lib/api';
import type { IChat } from '../../types';
import ChatCard from '../../components/ChatCard';
import Lucide from '@react-native-vector-icons/lucide';


export default function App() {
  const { user } = useUser();
  const [chats, setChats] = useState<IChat[]>([]);
  const [email, setEmail] = useState<string>("");
  const [modalVisible, setModalVisible] = useState(false);

  const getChats = async () => {
    const result = await fetchChats();
    setChats(result);
  };

  const handleSubmit = async () => {
    const response = await createChat(email);
    console.log(response);
    if (response) {
      setEmail("");
      setModalVisible(false);
      await getChats();
    }
  }

  useEffect(() => {
    getChats();
  }, []);

  useEffect(() => {
    console.log("Chats:", JSON.stringify(chats, null, 2));
  }, [chats]);

  return (
    <View style={styles.container}>
      {/* <Text>Hola, {user?.name}!</Text> */}
      <FlatList
        contentContainerStyle={{
          padding: 0,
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
            <ChatCard name={otherParticipant?.name} lastMessage={item.lastMessage.content} updatedAt={item.lastMessage.createdAt} />
          );
        }}
      />
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={styles.backdropDismiss}
            onPress={() => setModalVisible(false)}
          />
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>New Chat</Text>
            <TextInput
              onChangeText={setEmail}
              value={email}
              placeholder="User email"
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />
            <View style={styles.modalActions}>
              <Button title="Cancel" onPress={() => setModalVisible(false)} />
              <Button title="Add chat" onPress={handleSubmit} />
            </View>
          </View>
        </View>
      </Modal>

      <Pressable onPress={() => setModalVisible(true)} style={styles.addChatButton}>
        <Lucide name='message-square-plus' size={50} color={"white"} />
      </Pressable>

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
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  backdropDismiss: {
    flex: 1,
  },
  modalView: {
    height: '50%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  input: {
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  addChatButton: {
    backgroundColor: '#02be3d',
    padding: 10,
    borderRadius: 10,
    borderWidth: 0.5,
    position: 'absolute',
    bottom: 20,
    right: 30

  }
});
