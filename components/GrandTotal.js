import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GrandTotal = ({ total }) => {
  return (
    <View style={styles.container}>
      <View style={styles.centerContainer}>
        <Text style={styles.label}>NET BALANCE</Text>
        <Text style={styles.totalText}>Rs {total}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    width: '90%',
    backgroundColor: '#059669',
    borderRadius: 20,
    shadowColor: "#059669",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  centerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#DCFCE7',
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  totalText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 1,
  },
});

export default GrandTotal;
