import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from "react-native";
import React from "react";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const Earning = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Month Selector */}
      <View style={styles.monthSelector}>
        <TouchableOpacity style={styles.monthButton}>
          <Ionicons name="chevron-back" size={20} color="#4F46E5" />
        </TouchableOpacity>
        
        <Text style={styles.currentMonth}>February 2025</Text>
        
        <TouchableOpacity style={styles.monthButton}>
          <Ionicons name="chevron-forward" size={20} color="#4F46E5" />
        </TouchableOpacity>
      </View>

      {/* Main Earnings Card */}
      <View style={styles.earningCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardLabel}>Total Earnings</Text>
          <TouchableOpacity style={styles.downloadButton}>
            <Ionicons name="download-outline" size={18} color="#4F46E5" />
            <Text style={styles.downloadText}>Statement</Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.amount}>₹18,450</Text>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressLabel}>Target: ₹25,000</Text>
            <Text style={styles.progressPercentage}>74%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '74%' }]} />
          </View>
        </View>
        
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#EEF2FF' }]}>
              <MaterialCommunityIcons name="briefcase-check" size={20} color="#4F46E5" />
            </View>
            <Text style={styles.statValue}>42</Text>
            <Text style={styles.statLabel}>Jobs Completed</Text>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#ECFDF5' }]}>
              <MaterialCommunityIcons name="clock-check" size={20} color="#10B981" />
            </View>
            <Text style={styles.statValue}>96 hrs</Text>
            <Text style={styles.statLabel}>Active Hours</Text>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#FEF3C7' }]}>
              <MaterialCommunityIcons name="cash-multiple" size={20} color="#F59E0B" />
            </View>
            <Text style={styles.statValue}>₹439</Text>
            <Text style={styles.statLabel}>Avg/Job</Text>
          </View>
        </View>
      </View>

      {/* Weekly Breakdown */}
      <View style={styles.weeklyCard}>
        <Text style={styles.sectionTitle}>Weekly Breakdown</Text>
        
        <View style={styles.weekRow}>
          {[
            { week: 'W1', amount: '₹4,200', active: false },
            { week: 'W2', amount: '₹5,100', active: false },
            { week: 'W3', amount: '₹4,850', active: false },
            { week: 'W4', amount: '₹4,300', active: true },
          ].map((item, index) => (
            <View key={index} style={styles.weekItem}>
              <View style={[
                styles.weekCircle, 
                item.active && styles.activeWeekCircle
              ]}>
                <Text style={[
                  styles.weekText,
                  item.active && styles.activeWeekText
                ]}>{item.week}</Text>
              </View>
              <Text style={styles.weekAmount}>{item.amount}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Recent Payouts Header */}
      <View style={styles.payoutsHeader}>
        <Text style={styles.sectionTitle}>Recent Payouts</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Payout List */}
      {[
        { 
          id: 1, 
          date: '12 Feb 2025', 
          amount: '₹2,100', 
          status: 'completed',
          jobs: 3,
          method: 'Bank Transfer'
        },
        { 
          id: 2, 
          date: '05 Feb 2025', 
          amount: '₹4,850', 
          status: 'completed',
          jobs: 7,
          method: 'UPI'
        },
        { 
          id: 3, 
          date: '29 Jan 2025', 
          amount: '₹5,100', 
          status: 'completed',
          jobs: 8,
          method: 'Bank Transfer'
        },
        { 
          id: 4, 
          date: '22 Jan 2025', 
          amount: '₹4,200', 
          status: 'completed',
          jobs: 6,
          method: 'UPI'
        },
      ].map((payout) => (
        <View key={payout.id} style={styles.payoutCard}>
          <View style={styles.payoutHeader}>
            <View style={styles.dateContainer}>
              <Ionicons name="calendar-outline" size={16} color="#6B7280" />
              <Text style={styles.date}>{payout.date}</Text>
            </View>
            
            <View style={[styles.statusBadge, styles.completedBadge]}>
              <Ionicons name="checkmark-circle" size={12} color="#059669" />
              <Text style={styles.statusText}>Completed</Text>
            </View>
          </View>
          
          <View style={styles.payoutBody}>
            <View>
              <Text style={styles.payoutAmount}>{payout.amount}</Text>
              <View style={styles.jobCount}>
                <Ionicons name="briefcase-outline" size={14} color="#9CA3AF" />
                <Text style={styles.jobCountText}>{payout.jobs} jobs</Text>
              </View>
            </View>
            
            <View style={styles.methodContainer}>
              <View style={styles.methodBadge}>
                <Ionicons 
                  name={payout.method === 'UPI' ? "phone-portrait-outline" : "card-outline"} 
                  size={14} 
                  color="#4F46E5" 
                />
                <Text style={styles.methodText}>{payout.method}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.divider} />
          
          <TouchableOpacity style={styles.detailsButton}>
            <Text style={styles.detailsText}>View Details</Text>
            <Ionicons name="chevron-forward" size={16} color="#4F46E5" />
          </TouchableOpacity>
        </View>
      ))}

      {/* Performance Metrics */}
      <View style={styles.metricsCard}>
        <Text style={styles.sectionTitle}>Performance Metrics</Text>
        
        <View style={styles.metricsGrid}>
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>₹4,612</Text>
            <Text style={styles.metricLabel}>Avg Weekly</Text>
          </View>
          
          <View style={styles.metricDivider} />
          
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>98%</Text>
            <Text style={styles.metricLabel}>On-time Rate</Text>
          </View>
          
          <View style={styles.metricDivider} />
          
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>4.8★</Text>
            <Text style={styles.metricLabel}>Avg Rating</Text>
          </View>
        </View>
      </View>

      {/* Next Payout Info */}
      <View style={styles.nextPayoutCard}>
        <View style={styles.nextPayoutHeader}>
          <View>
            <Text style={styles.nextPayoutTitle}>Next Payout</Text>
            <Text style={styles.nextPayoutDate}>15 Feb 2025</Text>
          </View>
          <View style={styles.amountContainer}>
            <Text style={styles.nextPayoutAmount}>₹3,850</Text>
            <Text style={styles.nextPayoutSubtitle}>Estimated</Text>
          </View>
        </View>
        
        <View style={styles.jobsList}>
          <View style={styles.jobPill}>
            <Text style={styles.jobPillText}>Deep Cleaning</Text>
            <Text style={styles.jobPillAmount}>₹850</Text>
          </View>
          <View style={styles.jobPill}>
            <Text style={styles.jobPillText}>AC Service</Text>
            <Text style={styles.jobPillAmount}>₹1,200</Text>
          </View>
          <View style={styles.jobPill}>
            <Text style={styles.jobPillText}>+3 more</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Earning;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  
  monthSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  
  monthButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  currentMonth: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  
  earningCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  cardLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
  },
  
  downloadText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '600',
  },
  
  amount: {
    fontSize: 44,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 24,
  },
  
  progressContainer: {
    marginBottom: 24,
  },
  
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  progressLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  
  progressPercentage: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  
  progressFill: {
    height: '100%',
    backgroundColor: '#4F46E5',
    borderRadius: 4,
  },
  
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
  },
  
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#E5E7EB',
    marginHorizontal: 12,
  },
  
  weeklyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  
  weekItem: {
    alignItems: 'center',
  },
  
  weekCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  activeWeekCircle: {
    backgroundColor: '#4F46E5',
  },
  
  weekText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  
  activeWeekText: {
    color: '#FFFFFF',
  },
  
  weekAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  
  payoutsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  viewAllText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '600',
  },
  
  payoutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  
  payoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  
  date: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  completedBadge: {
    backgroundColor: '#ECFDF5',
  },
  
  statusText: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '600',
  },
  
  payoutBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  payoutAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  
  jobCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  
  jobCountText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  
  methodContainer: {
    alignItems: 'flex-end',
  },
  
  methodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
  },
  
  methodText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '500',
  },
  
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginBottom: 12,
  },
  
  detailsButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  
  detailsText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '600',
  },
  
  metricsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  
  metricsGrid: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
  },
  
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  
  metricDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#E5E7EB',
    marginHorizontal: 12,
  },
  
  nextPayoutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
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
  
  nextPayoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  
  nextPayoutTitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  nextPayoutDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginTop: 4,
  },
  
  amountContainer: {
    alignItems: 'flex-end',
  },
  
  nextPayoutAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  
  nextPayoutSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  
  jobsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  
  jobPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  
  jobPillText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },
  
  jobPillAmount: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
  },
});