import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import api from "../api";

const ViewBill = ({ route }) => {
  const { apiUrl } = route.params;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { ok, data: result } = await api.get(apiUrl);
        if (ok && result.status === "success") {
          setData(result.data);
        } else {
          setError(result.message || "Failed to fetch data");
        }
      } catch (err) {
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [apiUrl]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, { flex: 0.5 }]}>{item.id}</Text>
      <View style={[styles.cell, { flex: 2, alignItems: 'flex-start' }]}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.usernameText}>{item.username}</Text>
      </View>
      <Text style={[styles.cell, styles.amountText]}>Rs {item.amount}</Text>
      <Text style={[styles.cell, styles.dateText]}>{formatDate(item.dateandtime)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#059669" style={styles.loader} />
      ) : error ? (
        <Text style={styles.errorText}>Error: {error}</Text>
      ) : data.length > 0 ? (
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={[styles.headerCell, { flex: 0.5 }]}>ID</Text>
            <Text style={[styles.headerCell, { flex: 2, textAlign: 'left' }]}>DETAILS</Text>
            <Text style={styles.headerCell}>AMOUNT</Text>
            <Text style={styles.headerCell}>DATE</Text>
          </View>

          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.noDataText}>No records found</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDF4",
    padding: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    alignItems: "center",
  },
  headerCell: {
    flex: 1,
    color: "#374151",
    fontWeight: "800",
    textAlign: "center",
    fontSize: 10,
    letterSpacing: 1,
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  cell: {
    flex: 1,
    textAlign: "center",
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  usernameText: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  amountText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#059669',
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  noDataText: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    textAlign: "center",
    color: "#EF4444",
    fontWeight: "700",
    fontSize: 16,
    marginTop: 40,
  },
  loader: {
    marginTop: 40,
  },
  listContainer: {
    paddingBottom: 20,
  },
});

export default ViewBill;
