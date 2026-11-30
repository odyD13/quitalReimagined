import { Redirect } from 'expo-router';
import { useUser } from '../context/UserContext';
import { ActivityIndicator } from 'react-native';

export default function Index() {
  const { user, isLoading } = useUser();

  if(isLoading)
    return <ActivityIndicator />;

  if (!user)
    return <Redirect href="/login" />;

  return <Redirect href="/(tabs)" />;
}
