import { StyleSheet, Text, View } from "react-native";

export default function MessageBubble({ type, content }: { type: 'you' | 'other', content: string }) {
    return (
        <View style={[styles.container, type === 'you' ? styles.yourMessage : styles.othersMessage]}>
            <Text style={{fontSize: 20, color: type === 'you' ? "white" : "black" }}>{content}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        margin: 8,
        padding: 4,
        borderRadius: 4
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