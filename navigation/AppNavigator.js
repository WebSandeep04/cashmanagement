import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../components/HomeScreen';
import CashIn from '../components/CashIn';
import CashOut from '../components/CashOut';
import Report from '../components/Report';
import Login from '../components/Login';
import CurrentDate from '../components/CurrentDate';
import Setting from '../components/Setting';
import Icon from 'react-native-vector-icons/Ionicons';
import CreateUser from '../components/CreateUser';
import ViewUsers from '../components/ViewUsers';
import UserLogin from '../components/UserLogin';
import ViewBill from '../components/ViewBill';
import SplashScreen from '../components/SplashScreen';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

// Create the navigators
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <>
      <Tab.Navigator
        initialRouteName="HomeScreen"
        screenOptions={{
          tabBarActiveTintColor: '#059669',
          tabBarInactiveTintColor: '#9CA3AF',
          tabBarStyle: {
            height: 64,
            paddingBottom: 10,
            paddingTop: 10,
            borderTopWidth: 1,
            borderTopColor: '#F3F4F6',
            backgroundColor: '#fff',
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.05,
            shadowRadius: 10,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
          headerStyle: {
            backgroundColor: '#fff',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: '#F3F4F6',
          },
          headerTintColor: '#111827',
          headerTitleStyle: {
            fontWeight: '800',
            fontSize: 18,
          },
        }}
      >
        <Tab.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{
            title: 'Home',
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <Icon name="home" color={color} size={24} />
            ),
          }}
        />
        <Tab.Screen
          name="Report"
          component={Report}
          options={{
            title: 'Reports',
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <Icon name="document-text" color={color} size={24} />
            ),
          }}
        />
        <Tab.Screen
          name="Setting"
          component={Setting}
          options={{
            title: 'Settings',
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <Icon name="settings" color={color} size={24} />
            ),
          }}
        />
      </Tab.Navigator>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => Linking.openURL('https://triserv360.com/')}>
          <Text style={styles.footerText}>Powered by - Triserv360</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTintColor: '#111827',
          headerTitleStyle: {
            fontWeight: '800',
            fontSize: 18,
          },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="SplashScreen" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TabNavigator" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="CashIn" component={CashIn} options={{ headerShown: true, title: 'Cash In' }} />
        <Stack.Screen name="CashOut" component={CashOut} options={{ headerShown: true, title: 'Cash Out' }} />
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="CurrentDate" component={CurrentDate} options={{ headerShown: true, title: 'Date' }} />
        <Stack.Screen name="CreateUser" component={CreateUser} options={{ headerShown: true, title: 'Create User' }} />
        <Stack.Screen name="ViewUsers" component={ViewUsers} options={{ headerShown: true, title: 'Users List' }} />
        <Stack.Screen name="UserLogin" component={UserLogin} options={{ headerShown: false }} />
        <Stack.Screen name="ViewBill" component={ViewBill} options={{ headerShown: true, title: 'Transaction View' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#fff',
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  footerText: {
    color: '#9CA3AF',
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});

export default AppNavigator;
