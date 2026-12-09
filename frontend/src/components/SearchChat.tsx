import { View, Text, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import Lucide from '@react-native-vector-icons/lucide';

export default function SearchChat({ search, setSearch }: { search: string, setSearch: any }) {

    return (
        <View style={styles.search}>
            <Lucide name='search' size={24} />
            <TextInput
                onChangeText={setSearch}
                value={search}
                placeholder="Search contact"
                autoCapitalize="none"
                keyboardType="default"
                style={styles.input}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    search: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 12,
        borderRadius: 9999,
        borderWidth: 0.5,
        marginTop: 40,
        marginBottom: 20,
        width: '90%',
        overflow: 'hidden',
    },

    input: {
        flex: 1,
        minWidth: 0,
    }
});