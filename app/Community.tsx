import { View, Text, StyleSheet } from 'react-native';
import SocialFeed from '../components/SocialFeed';

export default function Community() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Community Hub</Text>
      <SocialFeed />
    </View>
  );
}
const styles = StyleSheet.create({
  container:{ flex:1, padding:16, backgroundColor:'#fff' },
  title:{ fontSize:24, fontWeight:'bold', marginBottom:16 }
});
