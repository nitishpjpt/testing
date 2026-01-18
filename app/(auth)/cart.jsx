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
import * as SecureStore from 'expo-secure-store';

import useCartStore from "../store/cartStore";
import { useAuth } from "../context/AuthContext";

export default function CartScreen() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const cartItems = useCartStore((state) => state.cartItems);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQty = useCartStore((state) => state.increaseQty);
  const decreaseQty = useCartStore((state) => state.decreaseQty);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalPrice = cartItems.reduce(
    (sum, item) =>
      sum + (item.price || item.charges || 0) * (item.qty || 1),
    0
  );

  // Function to get auth token from multiple sources
  const getAuthToken = async () => {
    try {
      // Priority 1: User token from context
      if (user?.token) {
        return user.token;
      }
      
      // Priority 2: Token from SecureStore
      const storedToken = await SecureStore.getItemAsync('token');
      if (storedToken) {
        return storedToken;
      }
      
      return null;
    } catch (error) {
      console.log("Error getting auth token:", error);
      return null;
    }
  };

  // Function to get user ID
  const getUserId = () => {
    return user?._id || user?.id || null;
  };

  // Function to create order
  const createOrder = async () => {
    try {
      const token = await getAuthToken();
      
      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_API_URL}/booking/create-order`,
        { 
          amount: totalPrice,
          currency: "INR"
        },
        {
          headers: token ? {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          } : {
            'Content-Type': 'application/json'
          },
          timeout: 10000 // 10 second timeout
        }
      );

      console.log("Order created:", response.data);

      if (response.data.success) {
        return {
          success: true,
          orderId: response.data.orderId,
          amount: response.data.amount,
          currency: response.data.currency
        };
      } else if (response.data.orderId) {
        // Some APIs return orderId directly without success flag
        return {
          success: true,
          orderId: response.data.orderId || response.data.id,
          amount: response.data.amount,
          currency: response.data.currency
        };
      } else {
        throw new Error(response.data.message || "Failed to create order");
      }
    } catch (error) {
      console.error("Create order error:", error.response?.data || error.message);
      
      let errorMessage = "Failed to create payment order. Please try again.";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message.includes("timeout")) {
        errorMessage = "Request timed out. Please check your internet connection.";
      } else if (error.message.includes("Network Error")) {
        errorMessage = "Network error. Please check your internet connection.";
      }
      
      throw new Error(errorMessage);
    }
  };

  // Function to verify payment
  const verifyPayment = async (paymentData) => {
    try {
      const token = await getAuthToken();
      const userId = getUserId();
      
      // Prepare verification data
      const verificationData = {
        razorpay_order_id: paymentData.razorpay_order_id,
        razorpay_payment_id: paymentData.razorpay_payment_id,
        razorpay_signature: paymentData.razorpay_signature,
        cartItems: cartItems.map(item => ({
          id: item.id,
          serviceId: item.serviceId || item.id,
          name: item.name || item.title,
          price: item.price || item.charges || 0,
          qty: item.qty || 1,
          image: item.image || item.img || null
        })),
        totalAmount: totalPrice,
        userId: userId, // Explicitly send userId
        userDetails: {
          name: user?.name,
          email: user?.email,
          phone: user?.phone
        }
      };

      console.log("Verifying payment with data:", verificationData);

      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_API_URL}/booking/verify`,
        verificationData,
        {
          headers: token ? {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          } : {
            'Content-Type': 'application/json'
          },
          timeout: 15000 // 15 second timeout for verification
        }
      );

      console.log("Verification response:", response.data);

      if (response.data.success) {
        return {
          success: true,
          bookingId: response.data.bookingId,
          booking: response.data.booking,
          message: response.data.message
        };
      } else {
        // Check for duplicate payment
        if (response.data.code === "DUPLICATE_PAYMENT") {
          return {
            success: true, // Treat as success
            bookingId: response.data.bookingId,
            booking: response.data.booking,
            message: response.data.message,
            code: "DUPLICATE_PAYMENT"
          };
        }
        
        return {
          success: false,
          message: response.data.message || "Payment verification failed",
          code: response.data.code
        };
      }
    } catch (error) {
      console.error("Verify payment error:", error.response?.data || error.message);
      
      // Handle duplicate payment error from server
      if (error.response?.data?.code === "DUPLICATE_PAYMENT") {
        return {
          success: true,
          bookingId: error.response.data.bookingId,
          booking: error.response.data.booking,
          message: error.response.data.message,
          code: "DUPLICATE_PAYMENT"
        };
      }
      
      let errorMessage = "Payment verification failed. Please contact support.";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message.includes("timeout")) {
        errorMessage = "Verification timed out. Please check your booking status.";
      }
      
      throw new Error(errorMessage);
    }
  };

  // Function to check payment status
  const checkPaymentStatus = async (paymentId, orderId) => {
    try {
      const response = await axios.get(
        `${process.env.EXPO_PUBLIC_API_URL}/booking/status/check`,
        {
          params: { paymentId, orderId },
          timeout: 10000
        }
      );
      
      return response.data;
    } catch (error) {
      console.error("Status check error:", error);
      return null;
    }
  };

  // Main payment handler
  const handlePayment = async () => {
    if (!cartItems.length) {
      Alert.alert("Cart Empty", "Please add items to cart");
      return;
    }

    // Check if total amount is valid
    if (totalPrice < 1) {
      Alert.alert("Invalid Amount", "Minimum payment amount is ₹1");
      return;
    }

    setLoading(true);
    setPaymentProcessing(true);

    try {
      // Step 1: Create order
      const orderResult = await createOrder();
      
      if (!orderResult.success) {
        throw new Error(orderResult.message || "Failed to create order");
      }

      // Step 2: Configure Razorpay options
      const options = {
        key: process.env.EXPO_PUBLIC_RAZORPAY_KEY,
        amount: orderResult.amount.toString(),
        currency: orderResult.currency || "INR",
        name: "Easy2Get Services",
        description: "Service Booking",
        order_id: orderResult.orderId,
        prefill: {
          email: user?.email || "",
          contact: user?.phone || "",
          name: user?.name || "",
        },
        notes: {
          userId: getUserId() || "guest",
          cartItems: JSON.stringify(cartItems)
        },
        theme: { color: "#0B61FF" },
        modal: {
          ondismiss: () => {
            console.log("Payment modal dismissed");
            setPaymentProcessing(false);
          }
        }
      };

      console.log("Opening Razorpay with options:", { 
        orderId: options.order_id,
        amount: options.amount 
      });

      // Step 3: Open Razorpay checkout
      const paymentData = await RazorpayCheckout.open(options);
      
      console.log("Razorpay payment data:", paymentData);

      // Step 4: Verify payment with backend
      setLoading(false);
      setPaymentProcessing(true);
      
      const verificationResult = await verifyPayment(paymentData);
      
      if (verificationResult.success) {
        // Success - clear cart and navigate
        clearCart();
        
        Alert.alert(
          "Success!",
          verificationResult.message || "Payment successful! Booking confirmed.",
          [
            {
              text: "View Booking",
              onPress: () => {
                router.replace({
                  pathname: "/my-booking",
                  params: { 
                    bookingId: verificationResult.bookingId,
                    success: "true"
                  },
                });
              }
            }
          ]
        );
      } else {
        // Verification failed
        Alert.alert(
          "Verification Failed",
          verificationResult.message || "Payment verification failed. Please contact support.",
          [
            {
              text: "Check Status",
              onPress: async () => {
                const status = await checkPaymentStatus(
                  paymentData.razorpay_payment_id,
                  paymentData.razorpay_order_id
                );
                
                if (status?.success) {
                  Alert.alert("Payment Status", `Payment is ${status.status} on Razorpay.`);
                }
              }
            },
            {
              text: "OK",
              style: "default"
            }
          ]
        );
      }
      
    } catch (error) {
      console.error("Payment process error:", error);
      
      // Handle specific Razorpay errors
      if (error.error) {
        const rzpError = error.error;
        
        if (rzpError.code === 2) {
          // User cancelled payment
          Alert.alert("Cancelled", "Payment was cancelled");
        } else if (rzpError.code === 0) {
          // Network error
          Alert.alert("Network Error", "Please check your internet connection");
        } else {
          // Other Razorpay errors
          Alert.alert(
            "Payment Error", 
            rzpError.description || "Payment process failed"
          );
        }
      } else {
        // Other errors
        Alert.alert(
          "Error",
          error.message || "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
      setPaymentProcessing(false);
    }
  };

  // Render empty cart
  if (cartItems.length === 0) {
    return (
      <View className="flex-1 bg-white justify-center items-center p-4">
        <Text className="text-2xl font-bold text-gray-500 mb-4">
          Your cart is empty
        </Text>
        <TouchableOpacity
          className="bg-black py-3 px-6 rounded-xl"
          onPress={() => router.back()}
        >
          <Text className="text-white text-lg font-semibold">
            Browse Services
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="p-4 border-b border-gray-200">
        <Text className="text-2xl font-bold">Your Cart</Text>
        <Text className="text-gray-500 mt-1">
          {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Cart Items List */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View className="bg-gray-50 p-4 mb-3 rounded-2xl flex-row items-center border border-gray-200">
            {item.img && (
              <Image
                source={typeof item.img === 'string' ? { uri: item.img } : item.img}
                className="w-20 h-20 rounded-xl mr-4"
                resizeMode="cover"
              />
            )}
            
            <View className="flex-1">
              <Text className="font-bold text-lg mb-1">
                {item.name || item.title || "Service"}
              </Text>
              <Text className="text-gray-600 mb-2">
                ₹{(item.price || item.charges || 0).toFixed(2)}
              </Text>
              
              <View className="flex-row items-center">
                <TouchableOpacity
                  onPress={() => decreaseQty(item.id)}
                  className="w-8 h-8 bg-gray-300 rounded-full items-center justify-center"
                  disabled={!item.qty || item.qty <= 1}
                >
                  <Text className="text-lg font-bold">-</Text>
                </TouchableOpacity>
                
                <Text className="mx-4 text-lg font-semibold min-w-8 text-center">
                  {item.qty || 1}
                </Text>
                
                <TouchableOpacity
                  onPress={() => increaseQty(item.id)}
                  className="w-8 h-8 bg-gray-300 rounded-full items-center justify-center"
                >
                  <Text className="text-lg font-bold">+</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={() => removeFromCart(item.id)}
                  className="ml-4 bg-red-500 px-4 py-2 rounded-full"
                >
                  <Text className="text-white font-semibold">Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View className="mt-4">
            {/* Price Summary */}
            <View className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
              <View className="flex-row justify-between mb-2">
                <Text className="text-gray-600">Subtotal</Text>
                <Text className="font-semibold">₹{totalPrice.toFixed(2)}</Text>
              </View>
              <View className="flex-row justify-between mb-2">
                <Text className="text-gray-600">Tax</Text>
                <Text className="font-semibold">₹0.00</Text>
              </View>
              <View className="h-px bg-gray-300 my-2" />
              <View className="flex-row justify-between">
                <Text className="text-xl font-bold">Total</Text>
                <Text className="text-xl font-bold">₹{totalPrice.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        }
      />

      {/* Payment Button */}
      <View className="p-4 border-t border-gray-200 bg-white">
        {paymentProcessing ? (
          <View className="items-center py-4">
            <ActivityIndicator size="large" color="#0B61FF" />
            <Text className="mt-2 text-gray-600">Processing payment...</Text>
          </View>
        ) : (
          <TouchableOpacity
            onPress={handlePayment}
            disabled={loading || totalPrice < 1}
            className={`py-4 rounded-xl ${loading || totalPrice < 1 ? "bg-gray-400" : "bg-black"}`}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-center text-lg font-semibold">
                Pay ₹{totalPrice.toFixed(2)} with Razorpay
              </Text>
            )}
          </TouchableOpacity>
        )}
        
        <Text className="text-center text-gray-500 text-sm mt-3">
          🔒 Secure payment powered by Razorpay
        </Text>
      </View>
    </View>
  );
}