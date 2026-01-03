import { View, Text } from "react-native";
import React from "react";
import "../../global.css"
import { Stack } from "expo-router";
import CategoryProductsAnimated from "./CategoryProducts";
import {AuthProvider} from "../context/AuthContext";

const RootLayout = () => {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#1A1A2E" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="CategoryProducts"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CategoryProductsPainter"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="ProviderList" options={{ headerShown: false }} />
        <Stack.Screen name="ServiceForm" options={{ headerShown: false }} />
        <Stack.Screen name="my-bookings" options={{ headerShown: false }} />

        <Stack.Screen name="cart" />

       
      </Stack>
    </AuthProvider>
  );
};

export default RootLayout;
