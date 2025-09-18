import { View, Button, StyleSheet } from 'react-native';

export default function FilterBar({ onFilter }: { onFilter: (f:object)=>void }) {
  return (
    <View style={styles.bar}>
      <Button title="Filter: Size" onPress={() => onFilter({ size:'M' })}/>
      <Button title="Filter: Color" onPress={() => onFilter({ color:'Black' })}/>
    </View>
  );
}
const styles = StyleSheet.create({
  bar:{ flexDirection:'row', justifyContent:'space-around', padding:8, backgroundColor:'#eee' }
});
