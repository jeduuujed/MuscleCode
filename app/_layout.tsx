import React, { useEffect, useState } from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { onAuthStateChanged, User } from 'firebase/auth';

import { ProductsProvider } from '../context/ProductsContext';
import { auth } from '../config/firebaseConfig';
import Auth from './index'; // your login / signup component

export default function Layout() {
  // 🔑 Track authentication state
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for login / logout
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoading(false);
    });

    // Clean up the listener on unmount
    return unsubscribe;
  }, []);

  // ⏳ While Firebase checks the current user
  if (loading) {
    return null; // or show a splash / loading indicator
  }

  // 🚪 If not logged in, show the Auth screen
  if (!user) {
    return <Auth />;
  }

  // ✅ Logged in → show the tabbed app
  return (
    <ProductsProvider>
      <Tabs
        screenOptions={{
          headerStyle: { backgroundColor: '#25292e' },
          headerTintColor: '#fff',
          tabBarStyle: { backgroundColor: '#25292e' },
          tabBarActiveTintColor: '#ffd33d',
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="Shop"
          options={{
            title: 'Shop',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cart" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="Community"
          options={{
            title: 'Community',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="ProductManager"
          options={{
            title: 'Manage',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="construct" color={color} size={size} />
            ),
          }}
        />
        {/* 🔑 New Logout tab */}
        <Tabs.Screen
          name="Logout"
          options={{
            title: 'Logout',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="log-out" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </ProductsProvider>
  );
}
