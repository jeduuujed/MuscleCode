import { View, Text, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MuscleCode Storefront</Text>
      <Text style={styles.subtitle}>
        Clean, responsive shopping experience…
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#fff' },
  title: { fontSize:28, fontWeight:'bold' },
  subtitle: { fontSize:16, marginTop:8, color:'#555' }
});
