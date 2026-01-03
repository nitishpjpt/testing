import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { MaterialCommunityIcons, Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, loading } = useAuth();

  // While restoring auth → show loader
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading profile...</Text>
      </View>
    );
  }

  // If user not logged in → redirect
  if (!user) {
    useEffect(() => {
      router.replace("/index");
    }, []);
    return null;
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 26, fontWeight: "700", color: "#000" }}>
          {user.name}
        </Text>

        <Text style={{ fontSize: 16, color: "#666", marginTop: 4 }}>
          {user.email}
        </Text>

        <TouchableOpacity style={{ position: "absolute", right: 20, top: 25 }}>
          <Feather name="edit-2" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Cards */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 20,
        }}
      >
        <ProfileCard
          icon="clipboard-text-outline"
          label="My bookings"
          onPress={() => router.push("/my-bookings")}
        />
        <ProfileCard icon="fridge-outline" label="Native devices" />
        <ProfileCard icon="headphones" label="Help & support" />
      </View>

      {/* Menu */}
      <View style={{ marginTop: 25 }}>
        <ProfileItem icon="file-document" label="My Plans" />
        <ProfileItem icon="wallet-outline" label="Wallet" />
        <ProfileItem icon="account-star-outline" label="Plus membership" />
        <ProfileItem icon="star-outline" label="My rating" />
        <ProfileItem icon="map-marker-outline" label="Manage addresses" />
        <ProfileItem icon="credit-card-outline" label="Payment methods" />
        <ProfileItem icon="cog-outline" label="Settings" />
        <ProfileItem icon="information-outline" label="About UC" />
      </View>

      {/* Refer Card */}
      <View
        style={{
          backgroundColor: "#eee6ff",
          marginHorizontal: 20,
          marginTop: 30,
          padding: 20,
          borderRadius: 16,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "700" }}>
          Refer & earn ₹100
        </Text>
        <Text style={{ color: "#444", marginTop: 6 }}>
          Get ₹100 when your friend completes first booking
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#7A3FFF",
            paddingVertical: 12,
            borderRadius: 12,
            marginTop: 15,
            width: 120,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            Refer now
          </Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity
        onPress={async () => {
          await logout();
          router.replace("/login");
        }}
        style={{
          marginTop: 30,
          marginHorizontal: 20,
          paddingVertical: 14,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#ff4d4d",
        }}
      >
        <Text
          style={{
            textAlign: "center",
            color: "#ff3b3b",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          Logout
        </Text>
      </TouchableOpacity>

      <Text
        style={{
          textAlign: "center",
          marginVertical: 30,
          color: "#666",
        }}
      >
        Version 7.6.28
      </Text>
    </ScrollView>
  );
}

/* ---------- Components ---------- */

function ProfileCard({ icon, label, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        width: "30%",
        backgroundColor: "#fff",
        paddingVertical: 25,
        borderRadius: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E5E5E5",
      }}
    >
      <MaterialCommunityIcons name={icon} size={32} color="#333" />
      <Text style={{ marginTop: 8, fontWeight: "600" }}>{label}</Text>
    </TouchableOpacity>
  );
}

function ProfileItem({ icon, label }) {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 18,
      }}
    >
      <MaterialCommunityIcons name={icon} size={26} color="#333" />
      <Text style={{ marginLeft: 18, fontSize: 16 }}>{label}</Text>
      <Ionicons
        name="chevron-forward"
        size={22}
        color="#999"
        style={{ marginLeft: "auto" }}
      />
    </TouchableOpacity>
  );
}
