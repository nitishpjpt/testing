import { View, Text } from "react-native";
import React from "react";
import "../global.css"
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider } from "./context/AuthContext";

const RootLayout = () => {
  return (
    <AuthProvider>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#1A1A2E" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tab)" options={{ headerShown: false }} />
        <Stack.Screen name="(providerTabs)" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
    </AuthProvider>
  );
};

export default RootLayout;
