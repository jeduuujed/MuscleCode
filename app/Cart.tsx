import { View, Text, StyleSheet } from 'react-native';

export default function Cart() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>
      {/* TODO: List cart items & proceed to checkout */}
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center' },
  title:{ fontSize:24, fontWeight:'600' }
});
