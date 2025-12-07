import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TaskProvider } from "../context/TaskContext";

export default function TabLayout() {
  return (
    <TaskProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#4CAF50",
          tabBarInactiveTintColor: "gray",
          tabBarStyle: { backgroundColor: "#fff", borderTopWidth: 0, elevation: 5 },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="completed"
          options={{
            title: "Completed",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="checkmark-done" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="pending"
          options={{
            title: "Pending",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="time" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </TaskProvider>
  );
}
