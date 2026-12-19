import Lucide from '@react-native-vector-icons/lucide'
import { View, Text, StyleSheet, Image, Pressable } from 'react-native'
import type { IParticipant } from '../types'
import { Link } from 'expo-router'
import { formatChatTimestamp } from '../utils/date'


export default function ChatCard({ id, name = "Username", email, lastMessage = "Ultimo mensaje", updatedAt = "" }: { id: string, name?: string, email?: string, lastMessage?: string, updatedAt?: string }) {
    return (
        <Link href={{ pathname: "/(chat)/[room]", params: { room: id, name, email } }} asChild>
            <Pressable style={styles.chatItem}>
                <View style={{ flexDirection: 'row', gap: 10 }}>

                    <Image source={require('../../assets/ODLogo1:1.png')} style={{ width: 50, height: 50, borderWidth: 0.5, borderRadius: 9999 }} />
                    <View>
                        <Text style={styles.username}>{name}</Text>
                        <Text>{lastMessage}</Text>
                    </View>
                </View>

                <Text>{formatChatTimestamp(updatedAt)}</Text>
            </Pressable>
        </Link>
    )
}

const styles = StyleSheet.create({
    chatItem: {
        backgroundColor: '#30fcff',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        // Android
        elevation: 4,
        width: '95%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 12,
    },
    username: {
        fontSize: 18,
        fontWeight: 'bold'
    }
})