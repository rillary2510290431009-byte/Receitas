import { Stack } from 'expo-router';

export default function Layout() {
  return (
   <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="index" // This is the name of the page and must match the url from root
        options={{
          title: 'Início',
        }}
      />
      <Stack.Screen
        name="Downloads" // This is the name of the page and must match the url from root
        options={{
          title: 'Downloads',
        }}
      />
    </Stack>
  );
}