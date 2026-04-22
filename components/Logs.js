import React, { useEffect, useState } from "react";
import { 
  Text, 
  View, 
  StyleSheet, 
  ActivityIndicator, 
  ScrollView, 
  TouchableOpacity,
  Dimensions,
  RefreshControl
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import api from "../api";

const { width } = Dimensions.get('window');

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLogs = async () => {
    try {
      const { ok, data: result } = await api.fetchLogs();
      if (ok && result.success) {
        setLogs(result.data);
      }
    } catch (error) {
      console.error("Error fetching logs:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchLogs();
  };

  const getSourceBadge = (source) => {
    const isCashIn = source.toLowerCase().includes('in');
    return (
      <View style={[styles.badge, isCashIn ? styles.badgeIn : styles.badgeOut]}>
        <Text style={[styles.badgeText, isCashIn ? styles.badgeTextIn : styles.badgeTextOut]}>
          {source.toUpperCase()}
        </Text>
      </View>
    );
  };

  const renderItem = (log, index) => (
    <View key={index} style={styles.row}>
      <View style={styles.sourceCol}>
        {getSourceBadge(log.source_table)}
      </View>
      <Text style={styles.idCol}>#{log.record_id}</Text>
      <View style={styles.userCol}>
        <Text style={styles.userName}>{log.last_updated_name || 'System'}</Text>
        <Text style={styles.userEmail}>{log.updated_by}</Text>
      </View>
      <View style={styles.changeCol}>
        <View style={styles.changeRow}>
          <Text style={styles.prevLabel}>Prev: </Text>
          <Text style={styles.prevValue}>{log.last_updated_amount || '0'}</Text>
        </View>
        <View style={styles.changeRow}>
          <Text style={styles.newLabel}>New: </Text>
          <Text style={styles.newValue}>{log.updated_amount}</Text>
        </View>
      </View>
      <Text style={styles.timestampCol}>{log.timestamp.split(' ')[1]}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#059669" />
        <Text style={styles.loadingText}>Loading activity...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Analytics Summary Header */}
      <View style={styles.analyticsHeader}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#DCFCE7' }]}>
            <Icon name="pulse-outline" size={20} color="#059669" />
          </View>
          <View>
            <Text style={styles.statValue}>{logs.length}</Text>
            <Text style={styles.statLabel}>Total Activities</Text>
          </View>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#DBEAFE' }]}>
            <Icon name="time-outline" size={20} color="#3B82F6" />
          </View>
          <View>
            <Text style={styles.statValue}>{logs[0]?.timestamp.split(' ')[1] || '--:--'}</Text>
            <Text style={styles.statLabel}>Last Update</Text>
          </View>
        </View>
      </View>

      <View style={styles.tableCard}>
        <View style={styles.tableHeader}>
          <Text style={[styles.headerText, styles.sourceCol]}>SOURCE</Text>
          <Text style={[styles.headerText, styles.idCol]}>ID</Text>
          <Text style={[styles.headerText, styles.userCol]}>USER</Text>
          <Text style={[styles.headerText, styles.changeCol]}>CHANGES</Text>
          <Text style={[styles.headerText, styles.timestampCol]}>TIME</Text>
        </View>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#059669"]} />}
        >
          {logs.length > 0 ? (
            logs.map((log, index) => renderItem(log, index))
          ) : (
            <View style={styles.emptyState}>
              <Icon name="clipboard-outline" size={48} color="#D1D5DB" />
              <Text style={styles.emptyText}>No recent activities found</Text>
            </View>
          )}
          <View style={{ height: 20 }} />
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: 'transparent',
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '600',
  },
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    width: '48%',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  tableCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#6B7280',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
    alignItems: 'center',
  },
  sourceCol: { width: 85 },
  idCol: { width: 45, fontSize: 12, color: '#9CA3AF', fontWeight: '700' },
  userCol: { flex: 1.5, paddingHorizontal: 4 },
  changeCol: { flex: 1.2, paddingHorizontal: 4 },
  timestampCol: { width: 55, fontSize: 11, color: '#9CA3AF', textAlign: 'right', fontWeight: '600' },
  
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  badgeIn: { backgroundColor: '#DCFCE7' },
  badgeOut: { backgroundColor: '#FEE2E2' },
  badgeText: { fontSize: 9, fontWeight: '800' },
  badgeTextIn: { color: '#059669' },
  badgeTextOut: { color: '#DC2626' },
  
  userName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  userEmail: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prevLabel: { fontSize: 9, color: '#9CA3AF' },
  prevValue: { fontSize: 11, color: '#6B7280', fontWeight: '600' },
  newLabel: { fontSize: 9, color: '#9CA3AF', marginLeft: 4 },
  newValue: { fontSize: 11, color: '#059669', fontWeight: '700' },
  
  emptyState: {
    padding: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    marginTop: 12,
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '600',
  },
});

export default Logs;
