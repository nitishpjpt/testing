import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function MyBooking() {
  const { bookingId } = useLocalSearchParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooking();
  }, []);

  const fetchBooking = async () => {
    try {
      const res = await api.get(`${process.env.EXPO_PUBLIC_API_URL}/booking/${bookingId}`);
      setBooking(res.data.booking);
    } catch (error) {
      console.log("Booking fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!booking) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>No booking found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-blue-500 mt-4">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-[#F8F8F8] p-4">
      <Text className="text-2xl font-bold mb-4">
        Booking Confirmed 🎉
      </Text>

      {/* SERVICES */}
      <View className="bg-white p-4 rounded-2xl mb-4">
        <Text className="text-lg font-semibold mb-3">
          Booked Services
        </Text>

        {booking.items.map((item, index) => (
          <View key={index} className="flex-row justify-between mb-2">
            <Text>
              {item.name} × {item.qty}
            </Text>
            <Text className="font-semibold">
              ₹ {item.price * item.qty}
            </Text>
          </View>
        ))}
      </View>

      {/* PAYMENT */}
      <View className="bg-white p-4 rounded-2xl mb-4">
        <Text className="text-lg font-semibold mb-2">
          Payment Details
        </Text>

        <Text>Paid By: {user?.name}</Text>
        <Text>Email: {user?.email}</Text>
        <Text>Payment ID: {booking.payment.paymentId}</Text>
        <Text>Status: {booking.payment.status}</Text>

        <Text className="text-xl font-bold mt-2">
          Total Paid: ₹{booking.totalAmount}
        </Text>
      </View>

      <TouchableOpacity
        className="bg-[#0B61FF] py-4 rounded-2xl"
        onPress={() => router.push("/my-bookings-list")}
      >
        <Text className="text-white text-center font-semibold text-lg">
          View All Bookings
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
