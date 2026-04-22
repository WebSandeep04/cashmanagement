import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import api from "../api";

const OpeningBalance = ({ apiUrl, showOpening, title }) => {
  const [openingBalance, setOpeningBalance] = useState(null); // State for storing the opening balance
  const [loading, setLoading] = useState(true); // State for loading indicator
  const [error, setError] = useState(null); // State for error handling

  useEffect(() => {
    // Function to fetch opening balance from API
    const fetchOpeningBalance = async () => {
      try {
        const { ok, data } = await api.get(apiUrl); // Use the passed API URL
        
        // Assuming the API returns an array, get the opening_balance from the first item
        if (ok && data && data.length > 0) {
          setOpeningBalance(data[0].opening_balance); // Access the first item in the array
        } else {
          setError("No opening balance data available.");
        }

        setLoading(false);
      } catch (error) {
        setError("Failed to fetch opening balance.");
        setLoading(false);
      }
    };

    fetchOpeningBalance();
  }, [apiUrl]); // Re-run when apiUrl prop changes

  if (!showOpening) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{title || "Default Title"}</Text>
      </View>
    );
  }


  // Loading state
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>OPENING BALANCE</Text>
      <Text style={styles.balanceText}>Rs {openingBalance}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6B7280",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  balanceText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#059669",
  },
  errorText: {
    color: "#EF4444",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default OpeningBalance;
