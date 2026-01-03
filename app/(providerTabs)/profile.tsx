import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "../context/AuthContext.js";


const Profile = () => {

   const { user, logout } = useAuth();

  if (!user) return null; // safety


  return (
    <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View className="bg-white px-5 pb-8 pt-14 rounded-b-3xl shadow-lg">
        <View className="items-center">
          {/* Profile Image */}
          <View className="relative mb-4">
            <View className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 items-center justify-center shadow-xl">
              <Text className="text-white text-4xl font-bold">N</Text>
            </View>
            
            {/* Edit Button */}
            <TouchableOpacity className="absolute bottom-2 right-2 bg-white w-10 h-10 rounded-full items-center justify-center shadow-md">
              <Ionicons name="camera-outline" size={20} color="#4F46E5" />
            </TouchableOpacity>
            
            {/* Online Status */}
            <View className="absolute top-2 right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white" />
          </View>
          
          {/* Name and Title */}
          <Text className="text-2xl font-bold text-gray-900">Nitish Kumar</Text>
          <Text className="text-gray-500 mt-1">Home Cleaning Expert</Text>
          
          {/* Rating and Stats */}
          <View className="flex-row items-center mt-3 bg-gray-50 px-4 py-2 rounded-full">
            <View className="flex-row items-center">
              <View className="bg-amber-50 px-3 py-1 rounded-full mr-3">
                <View className="flex-row items-center">
                  <Ionicons name="star" size={16} color="#F59E0B" />
                  <Text className="text-amber-700 font-semibold ml-1">4.8</Text>
                </View>
              </View>
              
              <View className="h-6 w-px bg-gray-300" />
              
              <View className="px-3">
                <Text className="text-gray-600 text-sm">Rating</Text>
              </View>
            </View>
            
            <View className="h-6 w-px bg-gray-300 mx-3" />
            
            <View className="flex-row items-center">
              <View className="px-3">
                <Text className="font-bold text-gray-900">124</Text>
                <Text className="text-gray-600 text-sm">Jobs</Text>
              </View>
              
              <View className="h-6 w-px bg-gray-300 mx-3" />
              
              <View className="px-3">
                <Text className="font-bold text-gray-900">98%</Text>
                <Text className="text-gray-600 text-sm">Success</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Account Section */}
      <View className="px-5 mt-6">
        <Text className="text-gray-500 text-sm font-medium mb-3">ACCOUNT</Text>
        
        <View className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <ProfileItem 
            icon="person-outline" 
            label="Personal Details" 
            subtitle="Update your personal information"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="shield-checkmark-outline" 
            label="Verification" 
            subtitle="ID Verified • 3 Documents"
            badge="Verified"
            badgeColor="bg-green-50 text-green-700"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="card-outline" 
            label="Payment Methods" 
            subtitle="Bank account • UPI"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="notifications-outline" 
            label="Notifications" 
            subtitle="Manage your alerts"
            showChevron
          />
        </View>
      </View>

      {/* Services Section */}
      <View className="px-5">
        <Text className="text-gray-500 text-sm font-medium mb-3">SERVICES</Text>
        
        <View className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <ProfileItem 
            icon="briefcase-outline" 
            label="My Services" 
            subtitle="3 active services"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="time-outline" 
            label="Working Hours" 
            subtitle="9 AM - 8 PM"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="pin-outline" 
            label="Service Areas" 
            subtitle="Gurgaon • Noida"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="pricetag-outline" 
            label="Pricing" 
            subtitle="Set your service rates"
            showChevron
          />
        </View>
      </View>

      {/* Business Section */}
      <View className="px-5">
        <Text className="text-gray-500 text-sm font-medium mb-3">BUSINESS</Text>
        
        <View className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <ProfileItem 
            icon="stats-chart-outline" 
            label="Performance" 
            subtitle="View your analytics"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="document-text-outline" 
            label="Documents" 
            subtitle="Contracts • Invoices"
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="help-circle-outline" 
            label="Help & Support" 
            showChevron
          />
          <View className="h-px bg-gray-100" />
          <ProfileItem 
            icon="settings-outline" 
            label="Settings" 
            showChevron
          />
        </View>
      </View>

      {/* Quick Actions */}
      <View className="px-5 mb-8">
        <View className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5">
          <Text className="text-lg font-bold text-gray-900 mb-2">Boost Your Profile</Text>
          <Text className="text-gray-600 mb-4">Complete your profile to get more jobs</Text>
          
          <View className="flex-row flex-wrap gap-3">
            <TouchableOpacity className="bg-white px-4 py-2 rounded-full flex-row items-center">
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text className="text-gray-700 font-medium ml-2">Add Photos</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="bg-white px-4 py-2 rounded-full flex-row items-center">
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text className="text-gray-700 font-medium ml-2">Get Certified</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="bg-white px-4 py-2 rounded-full flex-row items-center">
              <Ionicons name="checkmark-circle-outline" size={16} color="#6B7280" />
              <Text className="text-gray-700 font-medium ml-2">Add Reviews</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <View className="px-5 mb-10">
        <TouchableOpacity className="bg-white border-2 border-red-100 rounded-2xl p-4 flex-row items-center justify-center"  onPress={() => {
          router.replace("/"); // Redirect to main page
        }}>
          <Ionicons name="log-out-outline" size={22} color="#DC2626" />
          <Text className="text-red-600 font-semibold ml-3">Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Version Info */}
      <View className="items-center pb-8">
        <Text className="text-gray-400 text-sm">Urban Pro v2.4.1</Text>
        <Text className="text-gray-400 text-xs mt-1">© 2024 Urban Company</Text>
      </View>
    </ScrollView>
  );
};

// Enhanced ProfileItem Component
const ProfileItem = ({ 
  icon, 
  label, 
  subtitle, 
  badge, 
  badgeColor = "bg-gray-100 text-gray-700",
  showChevron = false,
  danger = false 
}: any) => (
  <TouchableOpacity className="flex-row items-center justify-between px-5 py-4">
    <View className="flex-row items-center flex-1">
      <View className={`w-10 h-10 rounded-lg items-center justify-center ${
        danger ? 'bg-red-50' : 'bg-gray-50'
      }`}>
        <Ionicons 
          name={icon} 
          size={20} 
          color={danger ? "#DC2626" : "#4F46E5"} 
        />
      </View>
      
      <View className="ml-3 flex-1">
        <Text className={`font-medium ${danger ? 'text-red-600' : 'text-gray-900'}`}>
          {label}
        </Text>
        {subtitle && (
          <Text className="text-gray-500 text-sm mt-1">{subtitle}</Text>
        )}
      </View>
      
      {badge && (
        <View className={`px-3 py-1 rounded-full ${badgeColor} mr-3`}>
          <Text className="text-xs font-semibold">{badge}</Text>
        </View>
      )}
    </View>
    
    {showChevron && (
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    )}
  </TouchableOpacity>
);

export default Profile;