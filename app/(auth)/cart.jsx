import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import axios from "axios";
import { router } from "expo-router";

import useCartStore from "../store/cartStore";
import { useAuth } from "../context/AuthContext";

export default function CartScreen() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const cartItems = useCartStore((state) => state.cartItems);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQty = useCartStore((state) => state.increaseQty);
  const decreaseQty = useCartStore((state) => state.decreaseQty);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalPrice = cartItems.reduce(
    (sum, item) =>
      sum + (item.price || item.charges) * (item.qty || 1),
    0
  );

  const handlePayment = async () => {
    if (!user) {
      Alert.alert("Login Required", "Please login to continue");
      return;
    }

    if (!cartItems.length) {
      Alert.alert("Cart Empty", "Please add items to cart");
      return;
    }

    try {
      setLoading(true);

      // 1️⃣ Create Razorpay order
      const orderRes = await axios.post(
        `${process.env.EXPO_PUBLIC_API_URL}/booking/create-order`,
        { amount: totalPrice },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      const order = orderRes.data;

      // 2️⃣ Razorpay options
      const options = {
        key: process.env.EXPO_PUBLIC_RAZORPAY_KEY, // ✅ ENV
        amount: order.amount,
        currency: "INR",
        name: "Easy2Get Services",
        description: "Service Booking",
        order_id: order.id,
        prefill: {
          email: user.email,
          contact: user.phone,
          name: user.name,
        },
        theme: { color: "#0B61FF" },
      };

      // 3️⃣ Open Razorpay
      const paymentData = await RazorpayCheckout.open(options);

      // 4️⃣ Verify payment + create booking
      const verifyRes = await axios.post(
        `${process.env.EXPO_PUBLIC_API_URL}/booking/verify`,
        {
          razorpay_order_id: paymentData.razorpay_order_id,
          razorpay_payment_id: paymentData.razorpay_payment_id,
          razorpay_signature: paymentData.razorpay_signature,
          cartItems,
          totalAmount: totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      if (verifyRes.data.success) {
        clearCart();

        // ✅ Navigate with bookingId
        router.replace({
          pathname: "/my-booking",
          params: { bookingId: verifyRes.data.bookingId },
        });
      }
    } catch (error) {
      console.log("Payment Error:", error);
      Alert.alert("Payment Failed", "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4">Your Cart</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="bg-gray-100 p-3 mb-3 rounded-2xl flex-row items-center">
            <Image
              source={item.img}
              className="w-16 h-16 rounded-xl mr-3"
            />

            <View className="flex-1">
              <Text className="font-semibold">
                {item.name || item.title}
              </Text>
              <Text className="text-gray-600">
                ₹ {item.price || item.charges}
              </Text>
            </View>

            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => decreaseQty(item.id)}
                className="px-3 py-1 bg-gray-300 rounded-full"
              >
                <Text>-</Text>
              </TouchableOpacity>

              <Text className="px-3 font-semibold">
                {item.qty || 1}
              </Text>

              <TouchableOpacity
                onPress={() => increaseQty(item.id)}
                className="px-3 py-1 bg-gray-300 rounded-full"
              >
                <Text>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => removeFromCart(item.id)}
              className="ml-2 bg-red-500 px-3 py-1 rounded-full"
            >
              <Text className="text-white">Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <View className="border-t pt-4 mt-4">
        <View className="flex-row justify-between mb-4">
          <Text className="text-xl font-semibold">Total</Text>
          <Text className="text-xl font-bold">₹ {totalPrice}</Text>
        </View>

        <TouchableOpacity
          onPress={handlePayment}
          disabled={loading}
          className={`py-4 rounded-xl ${
            loading ? "bg-gray-400" : "bg-black"
          }`}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-center text-lg font-semibold">
              Pay with Razorpay
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
