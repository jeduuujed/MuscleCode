import { View, Text, StyleSheet } from 'react-native';

export default function ProductDetail() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Detail Screen</Text>
      {/* TODO: Add customization options and Add-to-cart button */}
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center' },
  title:{ fontSize:24, fontWeight:'600' }
});
