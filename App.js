import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './src/screens/HomeScreen';
import CreateWalletScreen from './src/screens/CreateWalletScreen';
import ImportWalletScreen from './src/screens/ImportWalletScreen';
import SendScreen from './src/screens/SendScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#00A86B',
          tabBarInactiveTintColor: '#666',
          headerShown: false,
          tabBarStyle: { backgroundColor: '#121212', borderTopColor: '#333' }
        }}>
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({color}) => <Ionicons name="home" size={24} color={color} /> }} />
        <Tab.Screen name="Create" component={CreateWalletScreen} options={{ tabBarIcon: ({color}) => <Ionicons name="add-circle" size={24} color={color} /> }} />
        <Tab.Screen name="Import" component={ImportWalletScreen} options={{ tabBarIcon: ({color}) => <Ionicons name="download" size={24} color={color} /> }} />
        <Tab.Screen name="Send" component={SendScreen} options={{ tabBarIcon: ({color}) => <Ionicons name="send" size={24} color={color} /> }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}