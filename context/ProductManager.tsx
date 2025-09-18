import { useContext, useState } from 'react';
import {
  View, Text, TextInput, Button,
  FlatList, TouchableOpacity, StyleSheet
} from 'react-native';
import { ProductsContext } from '../context/ProductsContext';

export default function ProductManager() {
  const { products, createProduct, updateProduct, deleteProduct } =
    useContext(ProductsContext);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!name || !price) return;
    if (editingId) {
      updateProduct(editingId, { name, price: Number(price) });
      setEditingId(null);
    } else {
      createProduct({ name, price: Number(price) });
    }
    setName('');
    setPrice('');
  };

  const handleEdit = (id: string, pName: string, pPrice: number) => {
    setEditingId(id);
    setName(pName);
    setPrice(pPrice.toString());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Manager (CRUD Demo)</Text>

      <TextInput
        style={styles.input}
        placeholder="Product name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <Button
        title={editingId ? 'Update Product' : 'Add Product'}
        onPress={handleSave}
      />

      <FlatList
        style={{ marginTop: 20 }}
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.text}>
              {item.name} – ${item.price}
            </Text>
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => handleEdit(item.id, item.name, item.price)}
              >
                <Text style={styles.edit}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteProduct(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 10,
    borderRadius: 8, marginBottom: 10,
  },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee',
  },
  text: { fontSize: 16 },
  actions: { flexDirection: 'row' },
  edit: { color: 'blue', marginRight: 12 },
  delete: { color: 'red' },
});
