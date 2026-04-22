import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

// Modify the component to accept `apiUrl` and `user_id` props
const ItemSectionForUser = ({ apiUrl, userId, refreshTrigger,onEntryAdded }) => {
  const [items, setItems] = useState([]);
  const [visibleItems, setVisibleItems] = useState(5); // Number of items to display initially
  const [loading, setLoading] = useState(false);

  // Fetch data from API on component mount or when refreshTrigger changes
  useEffect(() => {
    const fetchItems = async () => {
      if (!userId) {
        Alert.alert("Error", "User ID is required.");
        return;
      }

      try {
        setLoading(true);
        // Include the user_id in the request URL
        const response = await fetch(`${apiUrl}?user_id=${userId}`);
        const data = await response.json();

        if (Array.isArray(data)) {
          setItems(data); // Set the fetched data to state
        } else {
          Alert.alert("", "No Records.");
        }
      } catch (error) {
        Alert.alert("Error", "An error occurred while fetching the data.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [apiUrl, userId, refreshTrigger]); // Dependency array includes `apiUrl`, `userId`, and `refreshTrigger`

  // Function to handle "View More"
  const handleViewMore = () => {
    setVisibleItems((prev) => prev + 5); // Increase visible items by 5
  };

  return (
    <View style={styles.itemsList}>
      {loading ? (
        <Text style={styles.loading}>Loading...</Text>
      ) : items.length === 0 ? (
        <Text style={styles.noItems}>No items found.</Text>
      ) : (
        <View>
          {items.slice(0, visibleItems).map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.itemLeft}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>TRANSACTION</Text>
              </View>
              <View style={styles.itemRight}>
                <Text style={styles.itemAmount}>Rs {item.amount}</Text>
                <Text style={styles.idText}>ID: {item.id}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {visibleItems < items.length && (
        <TouchableOpacity style={styles.moreBtn} onPress={handleViewMore}>
          <Text style={styles.moreBtnText}>VIEW MORE ({items.length - visibleItems} left)</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  itemsList: {
    width: "100%",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  itemLeft: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  itemMeta: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  itemRight: {
    alignItems: "flex-end",
  },
  itemAmount: {
    fontSize: 18,
    fontWeight: "800",
    color: "#059669",
  },
  idText: {
    fontSize: 10,
    color: "#9CA3AF",
    marginTop: 2,
    fontWeight: "600",
  },
  moreBtn: {
    backgroundColor: "#DCFCE7",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  moreBtnText: {
    color: "#059669",
    fontWeight: "700",
    fontSize: 14,
  },
  noItems: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 16,
    marginTop: 20,
  },
  loading: {
    textAlign: "center",
    color: "#059669",
    fontSize: 16,
    marginTop: 20,
  },
});

export default ItemSectionForUser;
