import { View, Text, StyleSheet, ScrollView } from 'react-native'
import MessageInput from '../../components/MessageInput'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MessageBubble from '../../components/MessageBubble';
import ChatHeader from '../../components/ChatHeader';

export default function ChatRoom() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { marginTop: insets.top, marginBottom: insets.bottom }]}>
      <ChatHeader username={"manolo"} />
      <View style={styles.body}>
        <ScrollView style={styles.messages}>
          <MessageBubble content='asdf' writenBy={'you'} />
          <MessageBubble content='asdf' writenBy={'other'} />
        </ScrollView>

        <MessageInput />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },

  body: {
    flex: 12,
    overflow: 'hidden'
  },

  messages: {
    flex: 1,
  }


});
