import { View, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';
import { useState } from 'react';

const mockProducts = [
  { id: '1', name: 'Muscle Tee', price: 25 },
  { id: '2', name: 'Lifting Gloves', price: 15 },
];

export default function Shop() {
  const [filter, setFilter] = useState({});
  return (
    <View style={styles.container}>
      <FilterBar onFilter={setFilter} />
      <FlatList
        data={mockProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
});
