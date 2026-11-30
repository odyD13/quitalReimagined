import { Slot } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { UserProvider } from '../context/UserContext';

export default function Layout() {
    return (
        <SafeAreaProvider>
            <UserProvider>
                <Slot />
            </UserProvider>
        </SafeAreaProvider>
    );
}