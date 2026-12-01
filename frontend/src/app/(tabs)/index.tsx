import { StatusBar } from 'expo-status-bar';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useUser } from '../../context/UserContext';

export default function App() {
  const { user, logout } = useUser();

  const handleSignOut = async () => {
    try {
      await logout();
      router.replace('/login');
    } catch (error) {
      Alert.alert(
        "Sign out failed",
        error instanceof Error ? error.message : "An unexpected error occurred."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text>Hola, {user?.email}!</Text>
      <Button title='Cerrar sesión' onPress={handleSignOut} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
