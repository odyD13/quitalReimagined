import { SafeAreaView } from "react-native-safe-area-context"
import { Alert, Button, StyleSheet, Text, TextInput } from 'react-native'
import { Link, router } from "expo-router";
import { useState } from "react";
import { fetchLoginEmail } from "../../lib/api";
import { useUser } from "../../context/UserContext";
import { IUser } from "../../types";

export default function Login() {
  const [email, setEmail] = useState("");
  const [passwd, setPasswd] = useState("");
  const { setUser } = useUser();

  const handleSubmit = async () => {
    try {
      const result = await fetchLoginEmail(email, passwd);
      if (!result?.user) {
        Alert.alert("Sign in failed", result?.message ?? "The server did not return a user.");
        return;
      }

      setUser(result.user as IUser);
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert(
        "Sign in failed",
        error instanceof Error ? error.message : "An unexpected error occurred."
      );
    }
  }

  return (
    <SafeAreaView style={styles.body}>
      <Text>Welcome Back!</Text>
      <Text>Sign In</Text>
      <TextInput placeholder="email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="password" value={passwd} onChangeText={setPasswd} secureTextEntry />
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