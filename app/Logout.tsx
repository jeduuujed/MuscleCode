// app/Logout.tsx
import React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

export default function Logout() {
  const handleLogout = async () => {
    try {
      await signOut(auth);        // 🔑 Firebase sign-out
      // ✅ No navigation needed:
      // Layout.tsx will see user=null and show <Auth />
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Are you sure you want to logout?</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#fff' },
  title: { fontSize:20, marginBottom:20, fontWeight:'600' },
});
