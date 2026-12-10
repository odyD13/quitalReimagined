import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Lucide from '@react-native-vector-icons/lucide'

export default function ChatHeader({ username }: { username: string }) {
    return (
        <View style={styles.container}>
            <View style={styles.otherUser}>
                <Lucide size={50} name="circle-user-round" />
                <View>

                <Text style={styles.username}>{username}</Text>

                <Text>online</Text>
                </View>
            </View>
            <View>

                <Lucide size={30} name="ellipsis-vertical" />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10

    },

    otherUser: {
        flexDirection: 'row',
        gap: 10
    },

    username: {
        fontSize: 20,
        fontWeight: '600'

    }

});