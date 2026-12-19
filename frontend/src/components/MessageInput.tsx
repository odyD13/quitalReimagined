import { View, TextInput, StyleSheet, Pressable } from 'react-native'
import { useState } from 'react'
import Lucide from '@react-native-vector-icons/lucide';

export default function MessageInput({ onSend }: { onSend: (message: string) => void }) {
    const [message, setMessage] = useState("");

    const handleSend = () => {
        if (!message.trim()) return;
        onSend(message);
        setMessage(""); // reinicia el estado del TextInput
    }

    return (
        <View style={styles.container}>
            <TextInput
                onChangeText={setMessage}
                value={message}
                placeholder="Send Message..."
                autoCapitalize="none"
                keyboardType="default"
                style={styles.search}
            />

            <Pressable style={styles.sendButton} onPress={handleSend}>
                <Lucide name='send' size={32}  />
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        paddingVertical: 8,
        backgroundColor: '#fafafa',
    },
    search: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        fontSize: 16,
        paddingHorizontal: 12,
        minHeight: 50,
        borderRadius: 20,
        borderWidth: 0.5,
        width: '75%',
        overflow: 'hidden',
    },

    input: {
        minWidth: 0,
    },

    sendButton: {
        backgroundColor: 'lightblue',
        borderRadius: 100,
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 2
    }

});