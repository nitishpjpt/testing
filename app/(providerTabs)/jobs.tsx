import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const Jobs = () => {
  return (
    <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>
      {/* Header with Stats */}
      <View className="px-5 pt-4 pb-4 bg-white border-b border-gray-100">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Available Jobs</Text>
            <Text className="text-gray-500 mt-1">Near your location</Text>
          </View>
          <TouchableOpacity className="bg-indigo-50 p-3 rounded-full">
            <Ionicons name="filter-outline" size={22} color="#4F46E5" />
          </TouchableOpacity>
        </View>
        
        {/* Stats Bar */}
        <View className="flex-row justify-between bg-gray-50 rounded-xl p-3">
          <View className="items-center flex-1">
            <Text className="text-lg font-bold text-gray-900">8</Text>
            <Text className="text-xs text-gray-500">Available</Text>
          </View>
          <View className="w-px bg-gray-200" />
          <View className="items-center flex-1">
            <Text className="text-lg font-bold text-gray-900">3</Text>
            <Text className="text-xs text-gray-500">Pending</Text>
          </View>
          <View className="w-px bg-gray-200" />
          <View className="items-center flex-1">
            <Text className="text-lg font-bold text-gray-900">5</Text>
            <Text className="text-xs text-gray-500">Today</Text>
          </View>
        </View>
      </View>

      {/* Sort and Filter */}
      <View className="px-5 py-3 flex-row justify-between items-center">
        <TouchableOpacity className="flex-row items-center bg-white px-4 py-2 rounded-full border border-gray-200">
          <Ionicons name="swap-vertical" size={16} color="#6B7280" />
          <Text className="text-gray-600 ml-2 font-medium">Sort: Nearest</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="flex-row items-center">
          <Ionicons name="map-outline" size={20} color="#4F46E5" />
          <Text className="text-indigo-600 ml-2 font-semibold">Map View</Text>
        </TouchableOpacity>
      </View>

      {/* Job Cards */}
      {[
        {
          id: 1,
          service: "AC Repair & Service",
          price: "₹699",
          address: "Sector 62, Noida",
          distance: "2.4 km",
          time: "Today, 3:00 PM - 5:00 PM",
          duration: "2 hours",
          customer: "Rahul Sharma",
          rating: "4.8",
          priority: "high",
          type: "repair"
        },
        {
          id: 2,
          service: "Home Deep Cleaning",
          price: "₹1,299",
          address: "DLF Phase 4, Gurgaon",
          distance: "1.8 km",
          time: "Today, 11:00 AM - 2:00 PM",
          duration: "3 hours",
          customer: "Priya Patel",
          rating: "4.9",
          priority: "normal",
          type: "cleaning"
        },
        {
          id: 3,
          service: "Plumbing - Pipe Fix",
          price: "₹449",
          address: "Sector 45, Gurgaon",
          distance: "3.2 km",
          time: "Tomorrow, 10:00 AM",
          duration: "1.5 hours",
          customer: "Amit Verma",
          rating: "4.7",
          priority: "urgent",
          type: "plumbing"
        },
        {
          id: 4,
          service: "Appliance Repair",
          price: "₹899",
          address: "Sector 53, Noida",
          distance: "4.1 km",
          time: "Today, 6:00 PM",
          duration: "2 hours",
          customer: "Neha Gupta",
          rating: "4.8",
          priority: "normal",
          type: "repair"
        },
        {
          id: 5,
          service: "Carpentry - Furniture",
          price: "₹1,599",
          address: "Sector 28, Gurgaon",
          distance: "5.3 km",
          time: "Tomorrow, 2:00 PM",
          duration: "4 hours",
          customer: "Sanjay Kumar",
          rating: "4.6",
          priority: "high",
          type: "carpentry"
        }
      ].map((job) => (
        <View key={job.id} className="mx-5 mb-4 bg-white rounded-2xl shadow-lg">
          {/* Job Header */}
          <View className="p-5 border-b border-gray-100">
            <View className="flex-row justify-between items-start">
              <View className="flex-1">
                <View className="flex-row items-center mb-2">
                  <View className={`p-2 rounded-lg ${
                    job.type === 'cleaning' ? 'bg-blue-50' :
                    job.type === 'repair' ? 'bg-green-50' :
                    job.type === 'plumbing' ? 'bg-purple-50' : 'bg-amber-50'
                  }`}>
                    <MaterialCommunityIcons 
                      name={
                        job.type === 'cleaning' ? "broom" :
                        job.type === 'repair' ? "tools" :
                        job.type === 'plumbing' ? "pipe" : "hammer"
                      } 
                      size={20} 
                      color={
                        job.type === 'cleaning' ? "#3B82F6" :
                        job.type === 'repair' ? "#10B981" :
                        job.type === 'plumbing' ? "#8B5CF6" : "#F59E0B"
                      } 
                    />
                  </View>
                  <View className="ml-3">
                    <Text className="text-lg font-bold text-gray-900">{job.service}</Text>
                    <View className="flex-row items-center mt-1">
                      <Ionicons name="star" size={14} color="#F59E0B" />
                      <Text className="text-gray-600 text-xs ml-1">{job.rating} • {job.customer}</Text>
                    </View>
                  </View>
                </View>
              </View>
              
              <View className="items-end">
                <Text className="text-2xl font-bold text-gray-900">{job.price}</Text>
                <Text className="text-gray-500 text-sm mt-1">Earnings</Text>
              </View>
            </View>
            
            {/* Priority Tag */}
            {job.priority === 'urgent' && (
              <View className="absolute top-5 right-5 bg-red-50 px-3 py-1 rounded-full">
                <View className="flex-row items-center">
                  <Ionicons name="flash" size={12} color="#DC2626" />
                  <Text className="text-red-600 text-xs font-semibold ml-1">URGENT</Text>
                </View>
              </View>
            )}
            {job.priority === 'high' && (
              <View className="absolute top-5 right-5 bg-amber-50 px-3 py-1 rounded-full">
                <Text className="text-amber-600 text-xs font-semibold">HIGH PRIORITY</Text>
              </View>
            )}
          </View>

          {/* Job Details */}
          <View className="p-5">
            {/* Location */}
            <View className="flex-row items-center mb-4">
              <View className="bg-gray-100 p-2 rounded-lg">
                <Ionicons name="location-outline" size={18} color="#4F46E5" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-gray-900 font-medium">{job.address}</Text>
                <View className="flex-row items-center mt-1">
                  <Ionicons name="navigate-outline" size={14} color="#6B7280" />
                  <Text className="text-gray-500 text-sm ml-1">{job.distance} away</Text>
                  <View className="w-1 h-1 bg-gray-300 rounded-full mx-2" />
                  <Ionicons name="car-outline" size={14} color="#6B7280" />
                  <Text className="text-gray-500 text-sm ml-1">15 min drive</Text>
                </View>
              </View>
            </View>

            {/* Time */}
            <View className="flex-row items-center mb-4">
              <View className="bg-gray-100 p-2 rounded-lg">
                <Ionicons name="time-outline" size={18} color="#10B981" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-gray-900 font-medium">{job.time}</Text>
                <View className="flex-row items-center mt-1">
                  <Ionicons name="timer-outline" size={14} color="#6B7280" />
                  <Text className="text-gray-500 text-sm ml-1">{job.duration} • Flexible timing available</Text>
                </View>
              </View>
            </View>

            {/* Service Details */}
            <View className="flex-row items-center mb-5">
              <View className="bg-gray-100 p-2 rounded-lg">
                <Ionicons name="information-circle-outline" size={18} color="#8B5CF6" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-gray-900 font-medium">Service Details</Text>
                <Text className="text-gray-500 text-sm mt-1">
                  {job.type === 'cleaning' ? 'Includes living room, kitchen, 2 bedrooms & 2 bathrooms' :
                   job.type === 'repair' ? 'AC not cooling, needs gas refill & cleaning' :
                   job.type === 'plumbing' ? 'Kitchen sink blockage, needs pipe cleaning' :
                   'Bedside table repair, hinge replacement'}
                </Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View className="flex-row gap-3">
              <TouchableOpacity className="flex-1 border-2 border-gray-300 py-4 rounded-xl items-center">
                <View className="flex-row items-center">
                  <Ionicons name="close-circle-outline" size={20} color="#6B7280" />
                  <Text className="text-gray-600 font-semibold ml-2">Reject</Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity className="flex-1 bg-indigo-600 py-4 rounded-xl items-center shadow-md shadow-indigo-200">
                <View className="flex-row items-center">
                  <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
                  <Text className="text-white font-semibold ml-2">Accept Job</Text>
                </View>
              </TouchableOpacity>
            </View>
            
            {/* Additional Options */}
            <TouchableOpacity className="mt-4 py-3 border-t border-gray-100 items-center">
              <View className="flex-row items-center">
                <Ionicons name="chatbubble-ellipses-outline" size={18} color="#4F46E5" />
                <Text className="text-indigo-600 font-medium ml-2">Message Customer</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* Bottom Navigation */}
      <View className="mx-5 mb-8 bg-white rounded-2xl shadow-lg p-5">
        <Text className="text-center text-gray-500 text-sm">
          Showing 5 of 8 available jobs
        </Text>
        <TouchableOpacity className="mt-4 bg-gray-50 py-3 rounded-xl items-center">
          <Text className="text-gray-700 font-semibold">Load More Jobs</Text>
        </TouchableOpacity>
      </View>

      {/* FAB for Refresh */}
      <TouchableOpacity className="absolute bottom-6 right-6 bg-indigo-600 w-14 h-14 rounded-full items-center justify-center shadow-lg shadow-indigo-500/30">
        <Ionicons name="refresh" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Jobs;