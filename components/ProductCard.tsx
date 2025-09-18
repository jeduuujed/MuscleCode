import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

type Product = { id: string; name: string; price: number };

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={{
        pathname: '/product/id',
        params: { id: product.id },
      }}
      asChild
    >
      <TouchableOpacity style={styles.card}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 8,
    borderRadius: 8,
    elevation: 2,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, color: '#333', marginTop: 4 },
});
