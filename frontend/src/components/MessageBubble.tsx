import { StyleSheet, Text, View } from "react-native";

export default function MessageBubble({ writenBy, content }: { writenBy: 'you' | 'other', content: string }) {
    return (
        <View style={[styles.container, writenBy === 'you' ? styles.yourMessage : styles.othersMessage]}>
            <Text style={{fontSize: 28, fontWeight: "400", color: writenBy === 'you' ? "white" : "black" }}>{content}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        margin: 8,
        padding: 8,
        borderRadius: 20,
        maxWidth: '60%'
    },

    yourMessage: {
        alignSelf: "flex-end",
        backgroundColor: "green",
    },

    othersMessage: {
        alignSelf: "flex-start",
        backgroundColor: "lightblue",
    }
})