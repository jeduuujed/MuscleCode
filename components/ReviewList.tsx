import { View, Text, StyleSheet } from 'react-native';

export default function ReviewList() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Reviews</Text>
      {/* TODO: Map through reviews from API */}
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ padding:16 },
  title:{ fontSize:20, fontWeight:'600' }
});
