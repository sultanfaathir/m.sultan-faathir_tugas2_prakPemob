import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";

import SummaryScreen from "./src/screens/SummaryScreen";
import MeetingsScreen from "./src/screens/MeetingsScreen";
import WeeklyScheduleScreen from "./src/screens/WeeklyScheduleScreen";

const Tab = createBottomTabNavigator();

// Ikon sederhana berbasis teks/emoji agar tidak perlu paket ikon tambahan
function TabIcon({ label, focused }) {
  return (
    <Text style={{ fontSize: 18, opacity: focused ? 1 : 0.4 }}>{label}</Text>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#2563EB",
          tabBarInactiveTintColor: "#9CA3AF",
          tabBarStyle: { paddingBottom: 6, paddingTop: 6, height: 58 },
          tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        }}
      >
        <Tab.Screen
          name="Ringkasan"
          component={SummaryScreen}
          options={{
            tabBarLabel: "Ringkasan",
            tabBarIcon: ({ focused }) => <TabIcon label="📋" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={MeetingsScreen}
          options={{
            tabBarLabel: "Pertemuan",
            tabBarIcon: ({ focused }) => <TabIcon label="🗒️" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Jadwal"
          component={WeeklyScheduleScreen}
          options={{
            tabBarLabel: "Jadwal",
            tabBarIcon: ({ focused }) => <TabIcon label="📅" focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
