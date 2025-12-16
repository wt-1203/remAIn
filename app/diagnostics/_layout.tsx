import { Stack } from 'expo-router';

export default function DiagnosticsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
            <Stack.Screen name="quiz" options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="next" />
            <Stack.Screen name="result" />
        </Stack>
    );
}
