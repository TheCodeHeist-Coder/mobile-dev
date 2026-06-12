import { StyleSheet, Text, View } from "react-native";

function App() {

  return (
    <View>
      <Text style={styles.text}> Hello! Raj </Text>
    </View>
  )
 
};

const styles = StyleSheet.create({
  text:{
    color: 'red'
  }
})

export default App;
