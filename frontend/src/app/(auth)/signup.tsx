import { SafeAreaView } from "react-native-safe-area-context";
import { Alert, Button, StyleSheet, Text, TextInput } from 'react-native';
import { Link, router } from "expo-router";
import { useState } from "react";
import { fetchSignUpEmail } from "../../lib/api";
import { useUser } from "../../context/UserContext";
import { IUser } from "../../types";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [passwd, setPasswd] = useState("");
  const { setUser } = useUser();

  const handleSubmit = async () => {
    try {
      const result = await fetchSignUpEmail(name, email, passwd);
      if (!result?.user) {
        Alert.alert("Sign up failed", result?.message ?? "The server did not return a user.");
        return;
      }

      setUser(result.user as IUser);
      router.navigate("/(tabs)");
    } catch (error) {
      Alert.alert(
        "Sign up failed",
        error instanceof Error ? error.message : "An unexpected error occurred."
      );
    }
  };

  return (
    <SafeAreaView style={styles.body}>
      <Text>Hello!</Text>
      <Text>Let's create your account</Text>
      <TextInput placeholder="username" value={name} onChangeText={setName} />
      <TextInput placeholder="email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="password" value={passwd} onChangeText={setPasswd} secureTextEntry />
      <Text>You already have an account? <Link href="/login">Sign in</Link></Text>
      <Button title="Sign Up" onPress={handleSubmit} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  body: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  }
});