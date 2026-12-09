import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native'
import React, { useState } from 'react'
import Lucide from '@react-native-vector-icons/lucide';

export default function MessageInput() {

    return (
        <View style={styles.container}>
            <TextInput
                // onChangeText={setSearch}
                // value={search}
                placeholder="Send Message..."
                autoCapitalize="none"
                keyboardType="default"
                style={styles.search}
            />

            <Pressable style={styles.sendButton}>
                <Lucide name='send' size={32} />
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        position: 'absolute',

        bottom: 0,
    },
    search: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        fontSize: 16,
        paddingHorizontal: 12,
        borderRadius: 20,
        borderWidth: 0.5,
        width: '75%',
        overflow: 'hidden',
    },

    input: {
        minWidth: 0,
    },

    sendButton: {
        borderWidth: 0.5,
        borderRadius: 100,
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 2
    }

});