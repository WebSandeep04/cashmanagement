import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Modal, TextInput, ActivityIndicator } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import api from "../api";

const ItemSection = ({ apiUrl, refreshTrigger, onRefresh }) => {
  const [items, setItems] = useState([]);
  const [visibleItems, setVisibleItems] = useState(5);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [updatedName, setUpdatedName] = useState("");
  const [updatedAmount, setUpdatedAmount] = useState("");
  const [localRefreshTrigger, setLocalRefreshTrigger] = useState(0);
  const [userName, setUserName] = useState(null);
  const [userID, setUserID] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const isMounted = useRef(true);

  useEffect(() => {
    const fetchUserID = async () => {
      try {
        const storedUserID = await AsyncStorage.getItem('userID');
        const storedUserName = await AsyncStorage.getItem('userName');
        if (storedUserID) {
          setUserID(storedUserID);
          setUserName(storedUserName);
        }
      } catch (error) {
        console.error('Error fetching userID from AsyncStorage:', error);
      }
    };
    fetchUserID();
    return () => { isMounted.current = false; };
  }, []);

  const filteredItems = items.filter(item =>
    item.id.toString().includes(searchQuery)
  );

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const { ok, data } = await api.get(apiUrl);
        if (ok && Array.isArray(data)) {
          setItems(data);
        } else {
          setItems([]);
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [apiUrl, refreshTrigger, localRefreshTrigger]);

  const handleViewMore = () => {
    setVisibleItems((prev) => prev + 5);
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setUpdatedName(item.name);
    setUpdatedAmount(item.amount.toString());
    setModalVisible(true);
  };

  const handleUpdate = async () => {
    if (!updatedName || !updatedAmount) {
      Alert.alert("Error", "Please enter both name and amount.");
      return;
    }

    try {
      const { ok, data } = await api.post(apiUrl.replace("fetch", "update"), {
        id: selectedItem.id,
        name: updatedName,
        amount: parseFloat(updatedAmount),
        user_id: userID,
        username: userName,
        previous_name: selectedItem.name,
        previous_amount: selectedItem.amount,
      });

      if (ok && data.success) {
        Alert.alert("Success", "Item updated successfully.");
        setModalVisible(false);
        setLocalRefreshTrigger((prev) => prev + 1);
        if (onRefresh) onRefresh();
      } else {
        Alert.alert("Error", data.message || "Failed to update the record.");
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred while updating.");
    }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#059669" style={{ marginTop: 20 }} />
      ) : (
        <View>
          <View style={styles.searchContainer}>
            <Icon name="search-outline" size={20} color="#9CA3AF" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by ID..."
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {filteredItems.slice(0, visibleItems).map((item) => (
            <TouchableOpacity 
              key={`${item.source}-${item.id}`} 
              style={styles.card}
              onPress={() => handleEdit(item)}
            >
              <View style={styles.itemLeft}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>{item.source?.toUpperCase() || 'TRANSACTION'}</Text>
              </View>
              <View style={styles.itemRight}>
                <Text style={styles.itemAmount}>Rs {item.amount}</Text>
                <Text style={styles.idText}>ID: {item.id}</Text>
              </View>
              <Icon name="chevron-forward" size={16} color="#E5E7EB" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {visibleItems < filteredItems.length && (
        <TouchableOpacity style={styles.moreBtn} onPress={handleViewMore}>
          <Text style={styles.moreBtnText}>VIEW MORE ({filteredItems.length - visibleItems} left)</Text>
        </TouchableOpacity>
      )}

      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Transaction</Text>
            
            <Text style={styles.fieldLabel}>Item Name</Text>
            <TextInput
              style={styles.modalInput}
              value={updatedName}
              onChangeText={setUpdatedName}
              placeholder="Enter item name"
              placeholderTextColor="#9CA3AF"
            />

            <Text style={styles.fieldLabel}>Amount (Rs)</Text>
            <TextInput
              style={styles.modalInput}
              value={updatedAmount}
              onChangeText={setUpdatedAmount}
              placeholder="Enter amount"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 24,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 24,
    textAlign: "center",
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 6,
    marginLeft: 4,
  },
  modalInput: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 14,
    fontSize: 16,
    color: "#111827",
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  saveBtn: {
    flex: 1.5,
    backgroundColor: "#059669",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginLeft: 8,
  },
  saveBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginRight: 8,
  },
  cancelBtnText: {
    color: "#4B5563",
    fontWeight: "700",
    fontSize: 16,
  },
});

export default ItemSection;
