import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView, Text, ActivityIndicator, TouchableOpacity, Alert } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import InputSection from "./InputSection";
import ItemSectionForUser from "./ItemSectionForUser";
import BillSectionForUser from "./BillSectionForUser";
import AsyncStorage from "@react-native-async-storage/async-storage"; // Import AsyncStorage
import CurrentDate from "./CurrentDate";
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from "@react-navigation/native";

import { API_URLS } from "../api";

const UserLogin = () => {
  const navigation = useNavigation();
  const [userID, setUserID] = useState(null);
  const [loadingUserID, setLoadingUserID] = useState(true); // Loading state for userID
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  const handleRefresh = () => {
    setRefreshTrigger((prev) => prev + 1); // Increment refresh trigger to re-render
  };

  const handleLogout = async () => {
    try {
      // Remove the user token from AsyncStorage
      await AsyncStorage.removeItem("userToken");
  
      // Navigate back to the login screen
      navigation.replace("Login");
  
      // Optional: Show a confirmation alert
      Alert.alert("Logout Successful", "You have been logged out.");
    } catch (error) {
      // Handle potential errors
      console.error("Logout Error:", error);
      Alert.alert("Error", "An error occurred while logging out. Please try again.");
    }
  };

  // Fetch the userID from AsyncStorage when the component mounts
  useEffect(() => {
    const fetchUserID = async () => {
      try {
        const storedUserID = await AsyncStorage.getItem("userID");
        if (storedUserID) {
          setUserID(storedUserID);
          console.log("Fetched UserID from AsyncStorage:", storedUserID); // Log the userID
        } else {
          console.log("No UserID found in AsyncStorage");
        }
      } catch (error) {
        console.error("Error fetching userID from AsyncStorage:", error);
      } finally {
        setLoadingUserID(false); // Set loading to false after the attempt to fetch userID
      }
    };

    fetchUserID();
  }, []); // Empty dependency array to run once when component mounts

  // Show a loading spinner if userID is still being fetched
  if (loadingUserID) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading...</Text>
      </View>
    );
  }

  // If no userID is found, show an alert or message
  if (!userID) {
    return (
      <View style={styles.loadingContainer}>
        <Text>No user ID found. Please log in again.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <CurrentDate />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.contentCard}>
          <Text style={styles.sectionTitle}>Add Transaction</Text>
          <InputSection 
            apiUrl={API_URLS.CASH_IN_API} 
            onEntryAdded={handleRefresh}  
            defaultName="Bill" 
            useSuggestions={"false"} 
            btntext={"+"} 
            isNameEditable={false}
          />
        </View>

        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          <ItemSectionForUser 
            apiUrl={API_URLS.FETCH_CASHIN_ACC_TO_USERID} 
            userId={userID} 
            onEntryAdded={handleRefresh} 
            refreshTrigger={refreshTrigger} 
          />
        </View>

        <View style={styles.billContainer}>
          <BillSectionForUser 
            apiUrl={API_URLS.FETCH_BILL_FOR_USER} 
            userId={userID} 
            onEntryAdded={handleRefresh} 
            refreshTrigger={refreshTrigger} 
          />
        </View>
      </ScrollView>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Icon name="log-out" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F0FDF4",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 16,
    marginLeft: 4,
  },
  contentCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  listContainer: {
    marginBottom: 24,
  },
  billContainer: {
    marginBottom: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0FDF4",
  },
  logoutButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF4444',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutText: {
    marginLeft: 8,
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
});



export default UserLogin;
