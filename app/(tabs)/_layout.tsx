import React from 'react';
import '../../global.css';

import { Tabs } from 'expo-router';
import { House, CalendarDots, Clock, User } from 'phosphor-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'gray',
        headerShown: false
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <House size={32} color={color} weight="duotone" />
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendario',
          tabBarIcon: ({ color }) => <CalendarDots size={32} color={color} weight="duotone" />
        }}
      />

      <Tabs.Screen
        name="clock"
        options={{
          title: 'Horário',
          tabBarIcon: ({ color }) => <Clock size={32} color={color} weight="duotone" />
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <User size={32} color={color} weight="duotone" />
        }}
      />
    </Tabs>
  );
}
