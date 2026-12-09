import { View, Text, StyleSheet } from 'react-native'
import MessageInput from '../../components/MessageInput'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MessageBubble from '../../components/MessageBubble';

export default function ChatRoom() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, {marginTop: insets.top, marginBottom: insets.bottom}]}>
      <MessageBubble content='asdf' type={'you'} />
      <MessageBubble content='asdf' type={'other'} />
      <MessageBubble content='asdf' type={'you'} />
      <MessageBubble content='asdf' type={'you'} />
      <MessageBubble content='asdf' type={'you'} />
      <MessageInput />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   flexDirection: 'column',
  }

});
