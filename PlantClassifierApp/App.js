import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './screens/HomeScreen';
import PhotoScreen from './screens/LinksScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tabs = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tabs.Navigator backBehavior="history" screenOptions={{ tabBarShowIcon: false }}>
        <Tabs.Screen name="Home" component={HomeScreen} options={{ title: 'Camera' }} />
        <Tabs.Screen name="Photo" component={PhotoScreen} />
        <Tabs.Screen name="Settings" component={SettingsScreen} />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}
