import Lucide from '@react-native-vector-icons/lucide'
import { View, Text, StyleSheet } from 'react-native'
import type { IParticipant } from '../types'

export default function ChatCard({ name = "Username", lastMessage = "Ultimo mensaje", updatedAt = "29:00" }: { name?: string, lastMessage?: string, updatedAt?: string }) {
    return (
        <View style={styles.chatItem}>
            <View style={{ flexDirection: 'row', gap: 10 }}>

                <Lucide size={40} name="circle-user-round" />
                <View>
                    <Text style={styles.username}>{name}</Text>
                    <Text>{lastMessage}</Text>
                </View>
            </View>

            <Text>{updatedAt}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    chatItem: {
        backgroundColor: '#30fcff',
        borderRadius: 10,
        borderWidth: 0.5,
        width: '90%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 12,
    },
    username: {
        fontSize: 18,
        fontWeight: 'bold'
    }
})