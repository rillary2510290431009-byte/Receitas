import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Início',
          title: 'Bem-Vindo',
         drawerIcon: () => <Ionicons name="home-outline" size={25} color="#3A98FF" />
        }}
      />
      <Drawer.Screen
        name="Receitas" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Receitas',
          title: 'Minhas Receitas',
          drawerIcon: () => <Ionicons name="restaurant-outline" size={25} color="#3A98FF" />
        }}
      />
      <Drawer.Screen
        name="tabs" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Aulas',
          title: 'Aulas',
            drawerIcon: ({ color, size }) => (
        <Ionicons name="clipboard" size={size} color={color} />
  ),
        }}
      />
      <Drawer.Screen
        name="Stack" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Downloads',
          title: 'Downloads',
            drawerIcon: ({ color, size }) => (
        <Ionicons name="download-outline" size={size} color={color} />
  ),
        }}
      />
    </Drawer>
  );
}
