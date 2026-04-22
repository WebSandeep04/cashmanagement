import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

const BillSectionForUser = ({ apiUrl, userId, refreshTrigger }) => {
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBill = async () => {
      try {
        // Construct the API URL with the user_id query parameter
        const response = await fetch(`${apiUrl}?user_id=${userId}`);
        const data = await response.json();

        if (data.total_amount !== undefined) {
          setBill(data.total_amount); // Set the total amount from the response
        } else {
          setError(data.error || "Failed to fetch data");
        }
      } catch (err) {
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    // Fetch the bill data whenever the component is mounted or `refreshTrigger` changes
    fetchBill();
  }, [apiUrl, userId, refreshTrigger]);

  if (loading) {
    return (
      <View style={[styles.card, styles.bottomGap]}>
        <ActivityIndicator size="small" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.card, styles.bottomGap]}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.label}>YOUR TOTAL BILL</Text>
      <Text style={styles.amountText}>Rs {bill}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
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
    textTransform: "uppercase",
  },
  amountText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#059669",
  },
  errorText: {
    fontSize: 12,
    color: "#EF4444",
    textAlign: "center",
    fontWeight: "600",
  },
});

export default BillSectionForUser;
