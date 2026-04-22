import React, { useState, useEffect, useRef } from 'react';
import { TextInput, TouchableOpacity, View, StyleSheet, Text, Alert, ScrollView, Keyboard } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api';

const InputSection = ({
  apiUrl,
  onEntryAdded,
  suggestionApiUrl,
  useSuggestions = true,
  defaultName = '',
  btntext,
  isNameEditable
}) => {
  const [name, setName] = useState(defaultName);
  const [amount, setAmount] = useState('');
  const [userID, setUserID] = useState(null);
  const [userName, setUserName] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false); // Added loading state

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

    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    setName(defaultName); // Reset the name when defaultName prop changes
  }, [defaultName]);

  const fetchSuggestions = async (query) => {
    if (!query || !useSuggestions) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const { ok, data: result } = await api.fetchSuggestions(suggestionApiUrl, query);
      if (ok && result.success && Array.isArray(result.data)) {
        setSuggestions(result.data);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  const handleSubmit = async () => {
    if (!amount || !name || !userName) {
      Alert.alert('Validation Error', 'Please enter both name and amount, and ensure user name is available.');
      return;
    }

    const userIDInt = userID ? parseInt(userID, 10) : null;

    setLoading(true); // Start loading

    try {
      const { ok, data } = await api.post(apiUrl, {
        name,
        amount: parseFloat(amount),
        user_id: userIDInt,
        username: userName,
      });

      if (ok) {
        setName(defaultName); // Reset name to defaultName after submission
        setAmount('');
        if (onEntryAdded) {
          onEntryAdded(); // Trigger the refresh function
        }
      } else {
        Alert.alert('Error', data.error || 'Failed to insert the record.');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred while inserting the record.');
      console.error('Error occurred:', error);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <View style={styles.inputSection}>
      <View style={styles.leftColumn}>
        <View style={styles.row}>
          <TextInput
            style={styles.input}
            placeholder="NAME"
            placeholderTextColor={"black"}
            value={name}
            editable={isNameEditable}
            onChangeText={(text) => {
              setName(text);
              fetchSuggestions(text);
            }}
          />
        </View>

        {showSuggestions && suggestions.length > 0 && (
          <View style={styles.suggestionContainer}>
            <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="handled">
              {suggestions.map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setName(suggestion);
                    setShowSuggestions(false);
                  }}
                  style={styles.suggestionItem}
                >
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <TextInput
          style={styles.input}
          placeholder="AMOUNT"
          placeholderTextColor={"black"}
          value={amount}
          onChangeText={setAmount} 
          keyboardType='number-pad'
        />
      </View>
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          style={[styles.button, styles.buttonLeft]}
          onPress={handleSubmit}
          disabled={loading} // Disable button while loading
        >
          {loading ? (
            <Text style={styles.loadingText}>Loading...</Text>
          ) : (
            <Text style={styles.buttonText}>{btntext}</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  inputSection: {
    flexDirection: 'column',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  leftColumn: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    height: 52,
    borderColor: '#E5E7EB',
    color: "#111827",
    fontSize: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
  },
  button: {
    width: "100%",
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#059669',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  loadingText: {
    color: '#fff',
    fontSize: 14,
  },
  suggestionContainer: {
    backgroundColor: '#fff',
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 12,
    position: 'absolute',
    top: 55,
    left: 0,
    right: 0,
    zIndex: 100,
    maxHeight: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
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
});

export default InputSection;
