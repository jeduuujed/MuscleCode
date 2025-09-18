import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// In a real app, fetch product from API or context
const mockProducts = [
  { id: '1', name: 'Muscle Tee', price: 25, description: 'Soft cotton tee for workouts.' },
  { id: '2', name: 'Lifting Gloves', price: 15, description: 'Protect your hands while lifting.' },
];

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Product not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>Price: ${product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
  price: { fontSize: 20, color: '#333', marginBottom: 8 },
  desc: { fontSize: 16, color: '#555' },
});
