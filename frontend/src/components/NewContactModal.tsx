import { View, Text, Modal, Pressable, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { createChat } from '../lib/api';
import Lucide from '@react-native-vector-icons/lucide';

export default function NewContactModal({ getChats }: { getChats: () => Promise<void> }) {
    const [modalVisible, setModalVisible] = useState(false);
    const [email, setEmail] = useState<string>("");

    const handleSubmit = async () => {
        const response = await createChat(email);
        console.log(response);
        if (response) {
            setEmail("");
            setModalVisible(false);
            await getChats();
        }
    }
    return (
        <>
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
                            <Pressable
                                style={({ pressed }) => [
                                    styles.actionButton,
                                    styles.cancelButton,
                                    pressed && styles.buttonPressed,
                                ]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </Pressable>
                            <Pressable
                                style={({ pressed }) => [
                                    styles.actionButton,
                                    styles.submitButton,
                                    pressed && styles.buttonPressed,
                                ]}
                                onPress={handleSubmit}
                            >
                                <Text style={styles.submitButtonText}>Add chat</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>


            <Pressable onPress={() => setModalVisible(true)} style={styles.addChatButton}>
                <Lucide name='message-square-plus' size={50} color={"white"} />
            </Pressable>
        </>
    )
}

const styles = StyleSheet.create({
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
    actionButton: {
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButton: {
        backgroundColor: '#f0f0f0',
        borderWidth: 1,
        borderColor: '#d4d4d4',
    },
    cancelButtonText: {
        color: '#333',
        fontWeight: '600',
        fontSize: 15,
    },
    submitButton: {
        backgroundColor: '#02be3d',
    },
    submitButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15,
    },
    buttonPressed: {
        opacity: 0.75,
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
