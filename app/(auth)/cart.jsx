import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import axios from "axios";
import { router } from "expo-router";

import useCartStore from "../store/cartStore.js";
import { useAuth } from "../context/AuthContext";

export default function CartScreen() {
  const { user } = useAuth();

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

    const options = {
      description: "Service Booking Payment",
      image: "https://razorpay.com/favicon.png",
      currency: "INR",
      key: "rzp_test_RqemqoJ07B0dTv",
      amount: totalPrice * 100,
      name: "Easy2Get Services",
      prefill: {
        email: user.email,
        contact: user.phone,
        name: user.name,
      },
      theme: { color: "#0B61FF" },
    };

    RazorpayCheckout.open(options)
      .then(async (data) => {
        try {
          const res = await axios.post(
            "https://urban-backend32.onrender.com/api/v1/booking",
            {
              cartItems,
              totalAmount: totalPrice,
              paymentId: data.razorpay_payment_id,
              paymentStatus: "success",
            },
            {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            }
          );

          clearCart();

          router.push({
            pathname: "/my-bookings",
            params: {
              booking: encodeURIComponent(
                JSON.stringify(res.data.booking)
              ),
            },
          });
        } catch (err) {
          console.log(err);
          Alert.alert("Booking Failed", "Please contact support");
        }
      })
      .catch(() => {
        Alert.alert("Payment Failed", "Transaction cancelled");
      });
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
          className="bg-black py-4 rounded-xl"
        >
          <Text className="text-white text-center text-lg font-semibold">
            Pay with Razorpay
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
