import { SafeAreaView } from "react-native-safe-area-context"
import { Button, StyleSheet, Text, TextInput } from 'react-native'
import { Link, router } from "expo-router";
import { useState } from "react";
import { fetchLoginEmail } from "../../lib/api";
import { useUser } from "../../context/UserContext";
import { IUser } from "../../types";
import * as SecureStore from 'expo-secure-store';

export default function Login() {
  const [email, setEmail] = useState("");
  const [passwd, setPasswd] = useState("");
  const { setUser } = useUser();

  const handleSubmit = async () => {
    const result = await fetchLoginEmail(email, passwd);
    const user: IUser = result.user as IUser;
    if (!user)
      return console.log("Login failed");
    
    setUser(result.user);
    const token: string = result.token;
    
    await SecureStore.setItemAsync("token", token);

    return router.navigate("/(tabs)");
  }

  return (
    <SafeAreaView style={styles.body}>
      <Text>Welcome Back!</Text>
      <Text>Sign In</Text>
      <TextInput placeholder="email" value={email} onChangeText={setEmail} />
      <TextInput placeholder="password" value={passwd} onChangeText={setPasswd} />
      <Text>Don't have an account? <Link href="/signup">Create one</Link></Text>
      <Button title="Login" onPress={handleSubmit} />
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