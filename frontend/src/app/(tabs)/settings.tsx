import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useUser } from '../../context/UserContext';
import { router } from 'expo-router';

export default function Settings() {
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
      <Text>Welcome to settings sonuvabitch</Text>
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
