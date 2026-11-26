import { SafeAreaView } from "react-native-safe-area-context"
import { Button, StyleSheet, Text, TextInput } from 'react-native'
import { Link } from "expo-router";

export default function Signup() {
  return (
    <SafeAreaView style={styles.body}>
      <Text>Hello!</Text>
      <Text>Let's create your account</Text>
      <TextInput placeholder="username"/>
      <TextInput placeholder="email"/>
      <TextInput placeholder="password"/>
      <Text>You already have an account? <Link href="/login">Create one</Link></Text>
      <Button title="Sign Up" />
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