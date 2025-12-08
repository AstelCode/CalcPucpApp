import { Tabs } from "expo-router";
import React from "react";

import { IconSymbol } from "@/components/ui/theme/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import "../../global.css";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarStyle: {
          height: 80,
          paddingBottom: 0,
          paddingTop: 0,
        },
        tabBarIconStyle: {
          width: 40, // Tu tamaño
          height: 40,
          marginBottom: 0,
          marginTop: 10,
        },

        tabBarItemStyle: {
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },

        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={40} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="course"
        options={{
          tabBarItemStyle: { display: "none" },
          tabBarIcon: () => null,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          tabBarIcon: ({ color }) => (
            <IconSymbol size={45} name="plus" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
