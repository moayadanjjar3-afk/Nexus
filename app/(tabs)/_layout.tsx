import { Tabs } from "expo-router";
import React from "react";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColorScheme } from "@/hooks/use-color-scheme";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
    
      screenOptions={{
        tabBarActiveTintColor: "red",
        headerShown: false,
        animation: "shift",

        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0,
          elevation: 5,
          height: 60,
          borderRadius: 15,
          shadowOffset: { width: 0, height: 2 },
          marginVertical: 16,
          shadowColor: "#000",
          margin: 20,
          position: "absolute",
          shadowOpacity: 0.1,

        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "الرئيسية",
          tabBarIcon: ({}) => (
            <IconSymbol size={28} name="house.fill" color={"orange"} />
          ),
        }}
      />
      <Tabs.Screen
        name="TABS/Regisger_User/Login" // <--- This must match the error log exactly
        options={{
          title: "الحساب",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="person-circle-sharp" color={"orange"} />
          ),
        }}
      />
      <Tabs.Screen
        name="TABS/Regisger_User/Register" // <--- This must match the error log exactly
        options={{
          title: "الحساب",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="person-circle-sharp" color={"orange"} />
          ),
        }}
      />
    </Tabs>
  );
}
