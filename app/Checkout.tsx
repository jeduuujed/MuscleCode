import { View, Text, StyleSheet } from 'react-native';

export default function Checkout() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      {/* TODO: Add secure payment options (Stripe/GCash/PayMaya) */}
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center' },
  title:{ fontSize:24, fontWeight:'600' }
});
