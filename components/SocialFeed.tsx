import { View, Text, StyleSheet } from 'react-native';

export default function SocialFeed() {
  return (
    <View style={styles.feed}>
      <Text>Instagram feed placeholder</Text>
      {/* TODO: Embed actual Instagram or show fetched posts */}
    </View>
  );
}
const styles = StyleSheet.create({
  feed:{ padding:16, backgroundColor:'#fafafa', borderRadius:8 }
});
