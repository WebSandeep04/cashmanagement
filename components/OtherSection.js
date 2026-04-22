import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import api from "../api";

const OtherSection = ({ apiUrl, refreshTrigger, title }) => {
  const [other, setOther] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOther = async () => {
      try {
        const { ok, data } = await api.get(apiUrl);

        if (ok && data.success) {
          setOther(data.totalOtherReturnAmount); 
        } else {
          setError(data.message || "Failed to fetch data");
        }
      } catch (err) {
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchOther();
  }, [apiUrl, refreshTrigger]);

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
      <Text style={styles.label}>{title || "TOTAL"}</Text>
      <Text style={styles.amountText}>Rs {other}</Text>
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

export default OtherSection;
