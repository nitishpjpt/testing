import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import LocationHeader from "../../components/locationHeader";
import { MaterialIcons } from "@expo/vector-icons";
import axios from "axios";

// ===== CATEGORY MAP =====
const CATEGORY_MAP = {
  painter: "Painter",
  electrician: "Electrician",
  plumber: "Plumber",
  acservice: "Ac Technician",
};

export default function ProviderList() {
  // ===== ROUTE PARAM =====
  const { categoryId } = useLocalSearchParams();

  // Normalize categoryId (Expo Router fix)
  const rawCategoryId = Array.isArray(categoryId)
    ? categoryId[0]
    : categoryId;

  const selectedServiceType = CATEGORY_MAP[rawCategoryId];

  const VISIT_CHARGE = 150;

  // ===== STATE =====
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ===== ANIMATIONS =====
  const headerY = useRef(new Animated.Value(-120)).current;
  const listOpacity = useRef(new Animated.Value(0)).current;
  const listTranslate = useRef(new Animated.Value(25)).current;

  // ===== HEADER ANIMATION =====
  useEffect(() => {
    Animated.sequence([
      Animated.timing(headerY, {
        toValue: 0,
        duration: 380,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(listOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(listTranslate, {
          toValue: 0,
          duration: 420,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  // ===== FETCH PROVIDERS ONLY WHEN CATEGORY READY =====
  useEffect(() => {
    if (selectedServiceType) {
      fetchProviders();
    }
  }, [selectedServiceType]);

  // ===== API CALL =====
  const fetchProviders = async () => {
    try {
      console.log("Selected Service:", selectedServiceType);
      console.log("API URL:", process.env.EXPO_PUBLIC_API_URL);

      const res = await axios.get(
        `${process.env.EXPO_PUBLIC_API_URL}/partner`
      );

      const partners = res.data?.data?.partners || [];

      console.log("All Partners:", partners);

      const filteredProviders = partners
        .filter(
          (p) =>
            p.serviceType &&
            p.serviceType.toLowerCase() ===
              selectedServiceType.toLowerCase()
        )
        .map((p) => ({
          id: p._id,
          name: p.name,
          experience: `${p.experience} years`,
          charges: p.charges,
          phone: p.phone,
        }));

      setProviders(filteredProviders);
    } catch (error) {
      console.log("Provider API Error:", error?.message || error);
    } finally {
      setLoading(false);
    }
  };

  // ===== BACK HANDLER =====
  const handleBack = () => {
    Animated.parallel([
      Animated.timing(listOpacity, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(listTranslate, {
        toValue: 20,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(headerY, {
        toValue: -120,
        duration: 260,
        useNativeDriver: true,
      }),
    ]).start(() => router.back());
  };

  return (
    <>
      <LocationHeader />

      <View className="flex-1 bg-[#F8F8F8]">
        <StatusBar style="dark" />

        {/* ===== HEADER ===== */}
        <Animated.View
          style={{
            height: 110,
            backgroundColor: "#0B61FF",
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,
            paddingTop: 20,
            paddingHorizontal: 84,
            transform: [{ translateY: headerY }],
          }}
        >
          <Text className="text-white text-xl font-semibold">
            {selectedServiceType || "Service"} Experts
          </Text>
          <Text className="text-blue-100 mt-1 text-sm">
            Best professionals near you · ₹{VISIT_CHARGE} visiting charge
          </Text>
        </Animated.View>

        {/* ===== BACK BUTTON ===== */}
        <View style={{ position: "absolute", top: 30, left: 14, zIndex: 20 }}>
          <TouchableOpacity
            onPress={handleBack}
            activeOpacity={0.85}
            style={{
              backgroundColor: "rgba(255,255,255,0.95)",
              padding: 8,
              borderRadius: 10,
              elevation: 4,
            }}
          >
            <MaterialIcons name="arrow-back" size={20} color="#0B61FF" />
          </TouchableOpacity>
        </View>

        {/* ===== CONTENT ===== */}
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" />
          </View>
        ) : (
          <Animated.ScrollView
            showsVerticalScrollIndicator={false}
            style={{
              flex: 1,
              opacity: listOpacity,
              transform: [{ translateY: listTranslate }],
              marginTop: -10,
              padding: 16,
            }}
          >
            {/* INFO CARD */}
            <View className="bg-white p-4 rounded-xl mb-4 shadow-sm">
              <Text className="text-lg font-bold">
                Verified {selectedServiceType} Providers
              </Text>
              <Text className="text-gray-500 mt-1">
                Trained & background-verified professionals
              </Text>
            </View>

            {/* EMPTY STATE */}
            {providers.length === 0 && (
              <View className="items-center mt-10">
                <Text className="text-gray-500 text-base">
                  No providers available for this service.
                </Text>
              </View>
            )}

            {/* PROVIDER LIST */}
            {providers.map((p) => (
              <Animated.View
                key={p.id}
                style={{
                  opacity: listOpacity,
                  transform: [{ translateY: listTranslate }],
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.9}
                  className="bg-white p-4 rounded-2xl mb-4 flex-row shadow-md"
                  style={{ elevation: 4 }}
                  onPress={() =>
                    router.push({
                      pathname: "/ServiceForm",
                      params: {
                        provider: JSON.stringify(p),
                      },
                    })
                  }
                >
                  <View className="bg-gray-100 rounded-xl p-2 mr-4">
                    <Image
                      source={require("../../assets/images/men.png")}
                      className="h-20 w-20 rounded-xl"
                    />
                  </View>

                  <View className="flex-1">
                    <Text className="text-lg font-semibold">{p.name}</Text>

                    <Text className="text-gray-500 mt-1">
                      {p.experience} experience
                    </Text>

                    <Text className="text-white font-bold rounded-lg p-1 w-[25vw] text-center mt-1 bg-green-500">
                      {p.phone}
                    </Text>

                    <Text className="bg-blue-100 text-blue-700 px-2 py-1 mt-2 rounded-md text-xs w-fit">
                      ₹{p.charges} Service Charge
                    </Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </Animated.ScrollView>
        )}
      </View>
    </>
  );
}
