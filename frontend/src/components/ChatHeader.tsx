import { View, Text, StyleSheet, Image, Pressable } from 'react-native'
import React from 'react'
import Lucide from '@react-native-vector-icons/lucide'
import { Link } from 'expo-router'

export default function ChatHeader({ username, isOnline }: { username: string, isOnline: boolean }) {
    return (
        <View style={styles.container}>
            <View style={styles.otherUser}>
                <Link href="/(tabs)" style={{ alignSelf: "center" }}>
                    <Lucide name='chevron-left' size={24} />
                </Link>
                <Image source={require('../../assets/ODLogo1:1.png')} style={{ width: 45, height: 45, borderWidth: 0.5, borderRadius: 9999 }} />

                {/* <Lucide size={40} name="circle-user-round" /> */}
                <View>

                    <Text style={styles.username}>{username}</Text>

                    <Text>{isOnline ? "online" : ""}</Text>
                </View>
            </View>
            <View>

                <Pressable>

                    <Lucide size={30} name="ellipsis-vertical" />
                </Pressable>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fafafa',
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