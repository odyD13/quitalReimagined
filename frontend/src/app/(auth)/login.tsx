import { SafeAreaView } from "react-native-safe-area-context"
import { Button, StyleSheet, Text, TextInput } from 'react-native'
import { Link } from "expo-router";

export default function Login() {
  return (
    <SafeAreaView style={styles.body}>
      <Text>Welcome Back!</Text>
      <Text>Sign In</Text>
      <TextInput placeholder="email"/>
      <TextInput placeholder="password"/>
      <Text>Don't have an account? <Link href="/signup">Create one</Link></Text>
      <Button title="Login" />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    body: {
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    }
});