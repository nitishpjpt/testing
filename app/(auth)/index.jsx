import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import API from "../services/api.js";
import * as SecureStore from "expo-secure-store";
import "../../global.css"

export default function RegisterScreen() {
  const router = useRouter();

  //    const testBackend = async () => {
  //   try {
  //     const res = await API.get("/health");
  //     alert(res.data.message);
  //   } catch (error) {
  //     alert("Backend not connected ❌");
  //     console.log(error.message);
  //   }
  // };

  // testBackend();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isConfirmPasswordFocused, setIsConfirmPasswordFocused] =
    useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [role, setRole] = useState("user"); // user | provider

  const handleConfirm = async () => {
    // Basic validation
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const response = await API.post("/user/login", {
        email,
        password,
      });
      console.log("LOGIN RESPONSE:", response.data);

      if (response.data.success) {
        const { token, data } = response.data;

        // 1️⃣ Store token securely
        await SecureStore.setItemAsync("token", token);
        await SecureStore.setItemAsync("user", JSON.stringify(data));

        // 2️⃣ Redirect based on role
        if (data.role === "user") {
          router.replace("/(tab)/uc");
        } else {
          router.replace("/(providerTabs)/dashboard");
        }
      } else {
        alert("Login failed");
      }
    } catch (error) {
      console.log("LOGIN ERROR:", error?.response?.data || error.message);

      alert(
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        "Invalid email or password"
      );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          {/* TOP IMAGE */}
          <View className="relative">
            <Image
              source={require("../../assets/banner-logo.jpg")}
              style={{ width: "100%", height: 200 }}
              resizeMode="cover"
            />
            <View className="absolute inset-0 bg-gradient-to-b from-transparent to-white" />
          </View>

          {/* CONTENT */}
          <View className="flex-1 px-6 pt-4 pb-8">
            {/* BRAND */}
            <View className="items-center mb-10">
              <View className="flex-row items-center mb-4">
                <View className="bg-black w-12 h-12 rounded-xl items-center justify-center mr-3">
                  <Text className="text-white text-xl font-bold">E2G</Text>
                </View>
                <View>
                  <Text className="text-3xl font-bold text-gray-900">
                    Easy 2 Get
                  </Text>
                  <Text className="text-sm text-gray-600">
                    Your home services expert
                  </Text>
                </View>
              </View>
            </View>

            {/* FORM */}
            <View className="mb-6">
              <Text className="text-2xl font-bold mb-2">Get Started</Text>
              <Text className="text-gray-600 mb-6">
                Create your account to continue
              </Text>

              {/* EMAIL INPUT */}
              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </Text>
                <View
                  className={`border-2 rounded-xl px-4 py-3 ${isEmailFocused
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200"
                    }`}
                >
                  <TextInput
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setIsEmailFocused(true)}
                    onBlur={() => setIsEmailFocused(false)}
                    className="text-base"
                  />
                </View>
              </View>

              {/* PASSWORD INPUT */}
              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-1">
                  Password
                </Text>
                <View
                  className={`border-2 rounded-xl px-4 py-3 flex-row items-center ${isPasswordFocused
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200"
                    }`}
                >
                  <TextInput
                    placeholder="Create a password"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setIsPasswordFocused(true)}
                    onBlur={() => setIsPasswordFocused(false)}
                    className="flex-1 text-base"
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#6b7280"
                    />
                  </TouchableOpacity>
                </View>
                <Text className="text-xs text-gray-500 mt-1">
                  Must be at least 6 characters
                </Text>
              </View>
            </View>

            {/* ROLE SELECTION */}
            <View className="mb-8">
              <Text className="text-sm text-gray-600 mb-3">Continue as</Text>

              <View className="flex-row gap-4 mt-4">
                {/* CUSTOMER */}
                <TouchableOpacity
                  onPress={() => setRole("user")}
                  activeOpacity={0.9}
                  className={`flex-1 rounded-2xl border px-4 py-5 ${role === "user"
                      ? "border-black bg-gray-100"
                      : "border-gray-200 bg-white"
                    }`}
                  style={{
                    shadowColor: "#000",
                    shadowOpacity: role === "user" ? 0.06 : 0.02,
                    shadowRadius: 6,
                    elevation: role === "user" ? 3 : 1,
                  }}
                >
                  <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mb-3">
                    <Ionicons name="person-outline" size={20} color="#111" />
                  </View>

                  <Text className="text-base font-semibold text-gray-900">
                    Customer
                  </Text>

                  <Text className="text-xs text-gray-500 mt-1">
                    Book home services
                  </Text>
                </TouchableOpacity>

                {/* PROVIDER */}
                <TouchableOpacity
                  onPress={() => setRole("provider")}
                  activeOpacity={0.9}
                  className={`flex-1 rounded-2xl border px-4 py-5 ${role === "provider"
                      ? "border-black bg-gray-100"
                      : "border-gray-200 bg-white"
                    }`}
                  style={{
                    shadowColor: "#000",
                    shadowOpacity: role === "provider" ? 0.06 : 0.02,
                    shadowRadius: 6,
                    elevation: role === "provider" ? 3 : 1,
                  }}
                >
                  <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mb-3">
                    <Ionicons name="briefcase-outline" size={20} color="#111" />
                  </View>

                  <Text className="text-base font-semibold text-gray-900">
                    Service Provider
                  </Text>

                  <Text className="text-xs text-gray-500 mt-1">
                    Offer services & earn
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* BUTTON */}
            <TouchableOpacity
              disabled={!email || !password}
              onPress={handleConfirm}
              className={`w-full py-4 rounded-xl items-center ${email && password ? "bg-black" : "bg-gray-200"
                }`}
            >
              <Text
                className={`font-semibold ${email && password ? "text-white" : "text-gray-500"
                  }`}
              >
                Continue
              </Text>
            </TouchableOpacity>

            {/* TERMS AND CONDITIONS */}
            <Text className="text-xs text-gray-500 text-center mt-6">
              By continuing, you agree to our{" "}
              <Text className="text-black font-medium">Terms of Service</Text>{" "}
              and <Text className="text-black font-medium">Privacy Policy</Text>
            </Text>

            {/* ALREADY HAVE ACCOUNT */}
            <View className="flex-row justify-center mt-4">
              <Text className="text-gray-600">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/login")}>
                <Text className="text-black font-medium">Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
