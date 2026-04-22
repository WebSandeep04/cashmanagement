import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import api from "../api";

const CashInTotalSection = ({ apiUrl,refreshTrigger, onHandleGetTotal  }) => {
  const [cashInTotal, setCashInTotal] = useState(null); // State to hold the total
  const [loading, setLoading] = useState(true); // State to handle loading
  const [error, setError] = useState(null); // State to handle errors

  useEffect(() => {
    // Fetch the data from the API
    const fetchCashInTotal = async () => {
      try {
        const { ok, data } = await api.get(apiUrl); // Use the passed API URL
        
        if (ok) {
          // Assuming the response structure is { total_sum: value }
          setCashInTotal(data.total_sum);
          onHandleGetTotal(data.total_sum);
        } else {
          setError("Failed to load data");
        }
        setLoading(false);
      } catch (error) {
        setError("Failed to load data");
        setLoading(false);
      }
    };

    if (apiUrl) {
      fetchCashInTotal();
    }
  }, [apiUrl,refreshTrigger]); // Only re-run the effect if apiUrl changes

  // Show loading indicator while fetching data
  if (loading) {
    return (
      <View style={styles.card}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Show error message if something went wrong
  if (error) {
    return (
      <View style={styles.card}>
        <Text style={styles.totalText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.label}>TOTAL SECTION</Text>
      <Text style={styles.totalText}>Rs {cashInTotal}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#DCFCE7",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#059669",
    shadowColor: "#059669",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    color: "#065F46",
    letterSpacing: 0.5,
    marginBottom: 2,
    textTransform: "uppercase",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "900",
    color: "#059669",
  },
});

export default CashInTotalSection;
