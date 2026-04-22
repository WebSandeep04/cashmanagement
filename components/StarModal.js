import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import api from '../api';

import Icon from 'react-native-vector-icons/Ionicons';

const StarModal = ({ isVisible, onClose, apiUrl, onEntryAdded, suggestionsApiUrl, useSuggestions = true, useDefaultType = true, defaultType = 'Return/sales' }) => {
  const [type, setType] = useState(useDefaultType ? defaultType : '');
  const [amount, setAmount] = useState('');
  const [userID, setUserID] = useState(null);
  const [userName, setUserName] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const fetchUserID = async () => {
      try {
        const storedUserID = await AsyncStorage.getItem('userID');
        const storedUserName = await AsyncStorage.getItem('userName');
        if (storedUserID && storedUserName) {
          setUserID(storedUserID);
          setUserName(storedUserName);
        }
      } catch (error) {
        console.error('Error fetching userID from AsyncStorage:', error);
      }
    };

    fetchUserID();
  }, []);

  useEffect(() => {
    if (isVisible) {
      if (useDefaultType && !type) {
        setType(defaultType);
      }
      setAmount('');
    }
  }, [isVisible]);

  const handleFetchSuggestions = async (query = '') => {
    try {
      const { ok, data } = await api.fetchSuggestions(suggestionsApiUrl, query);
      if (ok) {
        setSuggestions(data);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  const handleAddData = async () => {
    if (!type || !amount || !userID || !userName) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
  
    const requestData = {
      name: type,
      amount: parseFloat(amount),
      user_id: userID,
      username: userName,
    };
  
    try {
      const { ok, data: result } = await api.post(apiUrl, requestData);
  
      if (ok && result.status === 'success') {
        setType('');
        setAmount('');
        onEntryAdded && onEntryAdded();
        onClose();
      } else {
        Alert.alert("Error", result.message || "Failed to insert data");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  };

  return (
    <Modal visible={isVisible} animationType="fade" transparent={true} onRequestClose={onClose}>
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss();
          setSuggestions([]);
        }}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Icon name="close" size={24} color="#9CA3AF" />
            </TouchableOpacity>
  
            <Text style={styles.modalTitle}>Transaction Details</Text>
  
            <View style={styles.inputGroup}>
              <Text style={styles.label}>TRANSACTION TYPE</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Sales, Rent"
                placeholderTextColor="#9CA3AF"
                value={type}
                onFocus={() => handleFetchSuggestions()}
                onChangeText={(text) => {
                  setType(text);
                  handleFetchSuggestions(text);
                }}
              />
              
              {suggestions.length > 0 && (
                <View style={styles.suggestionContainer}>
                  <FlatList
                    data={suggestions}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={styles.suggestionItem}
                        onPress={() => {
                          setType(item);
                          setSuggestions([]);
                        }}
                      >
                        <Text style={styles.suggestionText}>{item}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              )}
            </View>
  
            <View style={styles.inputGroup}>
              <Text style={styles.label}>AMOUNT (Rs)</Text>
              <TextInput
                style={styles.input}
                placeholder="0.00"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
            </View>
  
            <TouchableOpacity style={styles.addButton} onPress={handleAddData}>
              <Text style={styles.addButtonText}>ADD TRANSACTION</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 24,
  },
  modalContainer: {
    width: "100%",
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 6,
    marginLeft: 4,
  },
  input: {
    height: 52,
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
    color: '#111827',
    fontSize: 16,
  },
  suggestionContainer: {
    backgroundColor: '#fff',
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 4,
    maxHeight: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  suggestionItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  suggestionText: {
    fontSize: 15,
    color: '#374151',
  },
  addButton: {
    height: 52,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    marginTop: 8,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default StarModal;
