import React from "react";
import "../../global.css";

import { Tabs } from "expo-router";
// import { House, CalendarDots, Clock, User } from 'phosphor-react-native';
import Icon from "react-native-vector-icons/FontAwesome";
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "blue",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          // tabBarIcon: ({ color }) => <House size={30} color={color} weight="duotone" />
          tabBarIcon: ({ color }) => (
            <Icon name="home" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: "Calendario",
          // tabBarIcon: ({ color }) => <CalendarDots size={30} color={color} weight="duotone" />
          tabBarIcon: ({ color }) => (
            <Icon name="calendar" size={30} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="clock"
        options={{
          title: "Horário",
          // tabBarIcon: ({ color }) => <Clock size={30} color={color} weight="duotone" />
          tabBarIcon: ({ color }) => (
            <Icon name="clock" size={30} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          // tabBarIcon: ({ color }) => <User size={30} color={color} weight="duotone" />
          tabBarIcon: ({ color }) => (
            <Icon name="user" size={30} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
