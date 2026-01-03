import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";

const Dashboard = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with Urban Company Style */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.name}>Nitish Kumar</Text>
          </View>
          <Text style={styles.profession}>Home Cleaning Expert</Text>
        </View>
        
        <View style={styles.headerRight}>
          <TouchableOpacity style={[styles.statusBadge, styles.onlineBadge]}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Online</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#333" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Earnings Card - Urban Company Style */}
      <View style={styles.earningCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Today's Earnings</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View Details</Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.amount}>₹1,250</Text>
        
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
            </View>
            <View>
              <Text style={styles.statValue}>5</Text>
              <Text style={styles.statLabel}>Jobs Done</Text>
            </View>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Ionicons name="time-outline" size={20} color="#3B82F6" />
            </View>
            <View>
              <Text style={styles.statValue}>6.5 hrs</Text>
              <Text style={styles.statLabel}>Active Time</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Quick Actions - Urban Company Grid Style */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      
      <View style={styles.actionsGrid}>
        <ActionCard
          icon="clipboard-text-outline"
          label="New Jobs"
          value="3"
          color="#4F46E5"
        />
        <ActionCard
          icon="calendar-clock"
          label="Schedule"
          value="Today: 4"
          color="#059669"
        />
        <ActionCard
          icon="cash-multiple"
          label="Earnings"
          value="₹8.5k"
          color="#EA580C"
        />
        <ActionCard
          icon="star-outline"
          label="Reviews"
          value="4.8"
          color="#F59E0B"
        />
      </View>

      {/* Performance Stats */}
      <View style={styles.performanceCard}>
        <Text style={styles.sectionTitle}>Performance</Text>
        
        <View style={styles.metricsRow}>
          <MetricCard
            icon="trophy"
            label="Rating"
            value="4.8"
            subtitle="/5.0"
            trend="+0.2"
          />
          <MetricCard
            icon="check-circle"
            label="Completion"
            value="98%"
            subtitle="Rate"
            trend="+2%"
          />
        </View>
        
        <View style={styles.detailedStats}>
          <StatRow 
            icon="briefcase-check" 
            label="Total Jobs" 
            value="124" 
            color="#4F46E5" 
          />
          <StatRow 
            icon="clock-check" 
            label="On Time" 
            value="96%" 
            color="#10B981" 
          />
          <StatRow 
            icon="close-circle" 
            label="Cancellation" 
            value="2%" 
            color="#EF4444" 
          />
          <StatRow 
            icon="repeat" 
            label="Repeat Customers" 
            value="67%" 
            color="#F59E0B" 
          />
        </View>
      </View>

      {/* Upcoming Jobs */}
      <View style={styles.upcomingJobsCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.sectionTitle}>Upcoming Jobs</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.jobItem}>
          <View style={styles.jobTime}>
            <Text style={styles.jobHour}>10:00 AM</Text>
            <Text style={styles.jobDuration}>2 hrs</Text>
          </View>
          <View style={styles.jobDetails}>
            <Text style={styles.jobTitle}>Deep Cleaning</Text>
            <Text style={styles.jobAddress}>Sector 45, Gurgaon</Text>
            <View style={styles.jobTags}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>₹850</Text>
              </View>
              <View style={[styles.tag, styles.priorityTag]}>
                <Text style={styles.priorityTagText}>Priority</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.navigateButton}>
            <Ionicons name="navigate-outline" size={20} color="#4F46E5" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

/* 🔹 Reusable Components */

const ActionCard = ({ icon, label, value, color }: any) => (
  <TouchableOpacity style={styles.actionCard}>
    <View style={[styles.actionIconContainer, { backgroundColor: color + '20' }]}>
      <MaterialCommunityIcons name={icon} size={24} color={color} />
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
    {value && <Text style={styles.actionValue}>{value}</Text>}
  </TouchableOpacity>
);

const MetricCard = ({ icon, label, value, subtitle, trend }: any) => (
  <View style={styles.metricCard}>
    <View style={styles.metricHeader}>
      <FontAwesome5 name={icon} size={16} color="#6B7280" />
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
    <View style={styles.metricValueContainer}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricSubtitle}>{subtitle}</Text>
    </View>
    <View style={styles.trendContainer}>
      <Ionicons name="trending-up" size={14} color="#10B981" />
      <Text style={styles.trendText}>{trend}</Text>
    </View>
  </View>
);

const StatRow = ({ icon, label, value, color }: any) => (
  <View style={styles.detailedStatRow}>
    <View style={styles.statLeft}>
      <View style={[styles.statRowIcon, { backgroundColor: color + '20' }]}>
        <MaterialCommunityIcons name={icon} size={18} color={color} />
      </View>
      <Text style={styles.detailedStatLabel}>{label}</Text>
    </View>
    <Text style={[styles.detailedStatValue, { color }]}>{value}</Text>
  </View>
);

export default Dashboard;

/* 🎨 Enhanced Styles */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 20,
  },
  
  header: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  
  headerLeft: {
    flex: 1,
  },
  
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  
  greeting: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginTop: 2,
  },
  
  profession: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
    marginTop: 4,
  },
  
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  
  onlineBadge: {
    backgroundColor: "#ECFDF5",
    borderColor: "#10B981",
  },
  
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
    marginRight: 6,
  },
  
  statusText: {
    color: "#047857",
    fontWeight: "600",
    fontSize: 12,
  },
  
  notificationButton: {
    position: "relative",
    padding: 8,
  },
  
  notificationBadge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#EF4444",
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  
  notificationCount: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  
  earningCard: {
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
  
  viewAllText: {
    fontSize: 14,
    color: "#4F46E5",
    fontWeight: "600",
  },
  
  amount: {
    fontSize: 40,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 20,
  },
  
  progressBar: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    marginBottom: 24,
    overflow: "hidden",
  },
  
  progressFill: {
    width: "75%",
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 4,
  },
  
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
  },
  
  statItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  
  statDivider: {
    width: 1,
    height: "100%",
    backgroundColor: "#E5E7EB",
    marginHorizontal: 16,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginTop: 32,
    marginBottom: 16,
  },
  
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  
  actionCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  
  actionLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
  
  actionValue: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
    fontWeight: "500",
  },
  
  performanceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  
  metricsRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 24,
  },
  
  metricCard: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: 16,
  },
  
  metricHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  
  metricLabel: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
  },
  
  metricValueContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
    marginBottom: 8,
  },
  
  metricValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  
  metricSubtitle: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  
  trendContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  
  trendText: {
    fontSize: 12,
    color: "#10B981",
    fontWeight: "600",
  },
  
  detailedStats: {
    gap: 12,
  },
  
  detailedStatRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  
  statLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  
  statRowIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  
  detailedStatLabel: {
    fontSize: 15,
    color: "#374151",
    fontWeight: "500",
  },
  
  detailedStatValue: {
    fontSize: 16,
    fontWeight: "700",
  },
  
  upcomingJobsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    marginTop: 8,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  
  jobItem: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  
  jobTime: {
    alignItems: "center",
    marginRight: 16,
  },
  
  jobHour: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  
  jobDuration: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  
  jobDetails: {
    flex: 1,
  },
  
  jobTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  
  jobAddress: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
  },
  
  jobTags: {
    flexDirection: "row",
    gap: 8,
  },
  
  tag: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  tagText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  
  priorityTag: {
    backgroundColor: "#FEE2E2",
  },
  
  priorityTagText: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "600",
  },
  
  navigateButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
  },
});