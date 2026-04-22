import React from "react";
import { Text, View, StyleSheet } from "react-native";

const HeaderSection = ({ title, openingBalance, showOpeningBalance = true, bgColor }) => {
  return (
    <View style={[styles.card, { borderTopColor: bgColor || "#059669" }]}>
      <Text style={styles.title}>{title}</Text>
      {showOpeningBalance && (
        <View style={styles.balanceContainer}>
          <Text style={styles.label}>OPENING BALANCE</Text>
          <Text style={styles.balanceText}>Rs {openingBalance}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderTopWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
    color: "#111827",
    letterSpacing: 1,
  },
  balanceContainer: {
    marginTop: 12,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 12,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  balanceText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#059669",
    marginTop: 2,
  },
});

export default HeaderSection;
