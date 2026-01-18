import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
  Image
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useAuth } from "../context/AuthContext";
import * as SecureStore from 'expo-secure-store';
import axios from "axios";
import { format } from 'date-fns';

export default function MyBooking() {
  const { bookingId } = useLocalSearchParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Function to get auth token
  const getAuthToken = async () => {
    try {
      // Check user token from context first
      if (user?.token) {
        return user.token;
      }
      
      // Fallback to SecureStore
      const storedToken = await SecureStore.getItemAsync('token');
      return storedToken;
    } catch (error) {
      console.log("Error getting auth token:", error);
      return null;
    }
  };

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (!bookingId) {
        throw new Error("Booking ID is missing");
      }

      const token = await getAuthToken();
      
      const response = await axios.get(
        `${process.env.EXPO_PUBLIC_API_URL}/booking/${bookingId}`,
        {
          headers: token ? {
            Authorization: `Bearer ${token}`,
          } : {},
          timeout: 10000 // 10 second timeout
        }
      );

      console.log("Booking API response:", response.data);

      if (response.data.success) {
        setBooking(response.data.booking);
      } else {
        setError(response.data.message || "Failed to fetch booking");
      }
    } catch (error) {
      console.error("Booking fetch error:", error.response?.data || error.message);
      
      let errorMessage = "Failed to load booking details";
      
      if (error.response?.status === 404) {
        errorMessage = "Booking not found";
      } else if (error.response?.status === 401) {
        errorMessage = "Please login to view booking";
        // Optionally redirect to login
        // router.push('/login');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message.includes("timeout")) {
        errorMessage = "Request timed out. Please try again.";
      } else if (error.message.includes("Network Error")) {
        errorMessage = "Network error. Please check your connection.";
      }
      
      setError(errorMessage);
      
      // Show alert for critical errors
      if (error.response?.status === 404 || error.response?.status === 401) {
        Alert.alert("Error", errorMessage, [
          {
            text: "OK",
            onPress: () => router.back()
          }
        ]);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchBooking();
  };

  const handleViewAllBookings = () => {
    router.push("/my-bookings-list");
  };

  const handleContactSupport = () => {
    // Implement contact support logic
    Alert.alert(
      "Contact Support",
      "Please email us at support@easy2get.com or call +91-XXXXXXXXXX",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Copy Email", onPress: () => {
          // Copy to clipboard
          // Clipboard.setStringAsync("support@easy2get.com");
        }},
        { text: "Call Support", onPress: () => {
          // Linking.openURL('tel:+91XXXXXXXXXX');
        }}
      ]
    );
  };

  // Format date
  const formatDate = (dateString) => {
    try {
      if (!dateString) return "N/A";
      const date = new Date(dateString);
      return format(date, 'dd MMM yyyy, hh:mm a');
    } catch (error) {
      return dateString;
    }
  };

  // Loading state
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#0B61FF" />
        <Text className="mt-4 text-gray-600">Loading booking details...</Text>
      </View>
    );
  }

  // Error state
  if (error && !booking) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-3xl mb-4">⚠️</Text>
        <Text className="text-xl font-bold text-center mb-2">Unable to Load Booking</Text>
        <Text className="text-gray-600 text-center mb-6">{error}</Text>
        
        <TouchableOpacity
          onPress={fetchBooking}
          className="bg-[#0B61FF] py-3 px-6 rounded-xl mb-3"
        >
          <Text className="text-white font-semibold">Try Again</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => router.back()}
          className="border border-gray-300 py-3 px-6 rounded-xl mb-3"
        >
          <Text className="text-gray-700">Go Back</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={handleContactSupport}
          className="border border-gray-300 py-3 px-6 rounded-xl"
        >
          <Text className="text-gray-700">Contact Support</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // No booking found
  if (!booking) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-3xl mb-4">📭</Text>
        <Text className="text-xl font-bold mb-2">No Booking Found</Text>
        <Text className="text-gray-600 text-center mb-6">
          The booking you're looking for doesn't exist or you don't have permission to view it.
        </Text>
        
        <TouchableOpacity
          onPress={() => router.push('/')}
          className="bg-[#0B61FF] py-3 px-6 rounded-xl mb-3"
        >
          <Text className="text-white font-semibold">Browse Services</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={handleViewAllBookings}
          className="border border-gray-300 py-3 px-6 rounded-xl"
        >
          <Text className="text-gray-700">View All Bookings</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#0B61FF"]}
        />
      }
    >
      {/* Header */}
      <View className="bg-white p-6 pt-12 pb-6">
        <View className="items-center mb-4">
          <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-3">
            <Text className="text-3xl">✓</Text>
          </View>
          <Text className="text-2xl font-bold text-center">
            Booking Confirmed!
          </Text>
          <Text className="text-gray-600 text-center mt-1">
            Your booking has been successfully processed
          </Text>
        </View>
        
        <View className="bg-green-50 p-4 rounded-2xl border border-green-200">
          <Text className="text-green-800 font-bold text-center">
            Booking ID: {booking._id?.substring(0, 8) || bookingId}
          </Text>
          <Text className="text-green-600 text-center mt-1">
            Booked on {formatDate(booking.createdAt || booking.bookingDate)}
          </Text>
        </View>
      </View>

      {/* Booking Status */}
      <View className="mx-4 mb-4">
        <View className="bg-white p-4 rounded-2xl shadow-sm">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="font-semibold text-lg">Booking Status</Text>
            <View className={`px-3 py-1 rounded-full ${
              booking.status === 'confirmed' ? 'bg-green-100' :
              booking.status === 'pending' ? 'bg-yellow-100' :
              booking.status === 'cancelled' ? 'bg-red-100' : 'bg-gray-100'
            }`}>
              <Text className={`font-semibold ${
                booking.status === 'confirmed' ? 'text-green-800' :
                booking.status === 'pending' ? 'text-yellow-800' :
                booking.status === 'cancelled' ? 'text-red-800' : 'text-gray-800'
              }`}>
                {booking.status?.toUpperCase() || 'PENDING'}
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-center mt-3">
            <View className="flex-1">
              <Text className="text-gray-600">Payment Status</Text>
              <Text className="font-semibold">
                {booking.payment?.status?.toUpperCase() || 'PENDING'}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="text-gray-600">Total Amount</Text>
              <Text className="font-semibold text-lg">
                ₹{booking.totalAmount?.toFixed(2) || '0.00'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Services Section */}
      <View className="mx-4 mb-4">
        <Text className="text-lg font-bold mb-3">Booked Services</Text>
        <View className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {booking.items?.map((item, index) => (
            <View
              key={index}
              className={`p-4 ${index !== booking.items.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <View className="flex-row">
                {item.image && (
                  <Image
                    source={{ uri: item.image }}
                    className="w-16 h-16 rounded-xl mr-4"
                    resizeMode="cover"
                  />
                )}
                <View className="flex-1">
                  <Text className="font-semibold text-lg mb-1">
                    {item.name || 'Service'}
                  </Text>
                  <Text className="text-gray-600 mb-2">
                    Quantity: {item.qty || 1}
                  </Text>
                  <View className="flex-row justify-between">
                    <Text className="text-gray-500">
                      ₹{(item.price || 0).toFixed(2)} each
                    </Text>
                    <Text className="font-bold">
                      ₹{((item.price || 0) * (item.qty || 1)).toFixed(2)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
          
          {/* Total */}
          <View className="p-4 bg-gray-50">
            <View className="flex-row justify-between items-center">
              <Text className="font-bold text-lg">Total</Text>
              <Text className="font-bold text-xl">
                ₹{booking.totalAmount?.toFixed(2) || '0.00'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Payment Details */}
      <View className="mx-4 mb-4">
        <Text className="text-lg font-bold mb-3">Payment Details</Text>
        <View className="bg-white p-4 rounded-2xl shadow-sm">
          <DetailRow label="Payment ID" value={booking.payment?.paymentId || 'N/A'} />
          <DetailRow label="Order ID" value={booking.payment?.orderId || 'N/A'} />
          <DetailRow label="Payment Method" value={booking.payment?.method || 'Razorpay'} />
          <DetailRow label="Payment Status" value={booking.payment?.status || 'Pending'} />
          <DetailRow label="Payment Date" value={formatDate(booking.payment?.timestamp || booking.createdAt)} />
          <DetailRow label="Currency" value={booking.payment?.currency || 'INR'} />
          
          {booking.payment?.amount && (
            <View className="mt-3 pt-3 border-t border-gray-100">
              <DetailRow label="Amount Paid" value={`₹${booking.payment.amount.toFixed(2)}`} bold />
            </View>
          )}
        </View>
      </View>

      {/* User Details */}
      {user && (
        <View className="mx-4 mb-4">
          <Text className="text-lg font-bold mb-3">Your Details</Text>
          <View className="bg-white p-4 rounded-2xl shadow-sm">
            <DetailRow label="Name" value={user.name} />
            <DetailRow label="Email" value={user.email} />
            {user.phone && <DetailRow label="Phone" value={user.phone} />}
          </View>
        </View>
      )}

      {/* Actions */}
      <View className="mx-4 mb-8">
        <TouchableOpacity
          onPress={handleViewAllBookings}
          className="bg-[#0B61FF] py-4 rounded-2xl mb-3"
        >
          <Text className="text-white text-center font-semibold text-lg">
            View All Bookings
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => router.push('/')}
          className="border border-gray-300 py-4 rounded-2xl"
        >
          <Text className="text-gray-700 text-center font-semibold">
            Book More Services
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={handleContactSupport}
          className="mt-4 py-3"
        >
          <Text className="text-gray-500 text-center">
            Need help? Contact Support
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Helper component for detail rows
const DetailRow = ({ label, value, bold = false }) => (
  <View className="flex-row justify-between py-2">
    <Text className="text-gray-600">{label}</Text>
    <Text className={`${bold ? 'font-bold' : 'font-medium'}`}>
      {value}
    </Text>
  </View>
);