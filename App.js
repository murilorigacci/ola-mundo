import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.estilotexto}>Meu nome é Murilo Rigacci</Text>
      <StatusBar style="auto" />
     <Image source={require('./assets/murilo.png')}
      style={{  width: 200,          // Tamanho igual para as duas
    height: 200,
    borderRadius: 100,   // Metade do width/height para ficar redondo
    borderWidth: 2,      // Opcional: uma borda para destacar
    borderColor: '#dbd801' }}
      />
      <Text style={styles.estilotexto}>Eu sou o Batman</Text>
      <Image source={{ uri: 'https://i.pinimg.com/736x/d3/81/e8/d381e8c068daf7ce27add992160fc098.jpg'}}
      style={{  width: 200,          // Tamanho igual para as duas
    height: 200,
    borderRadius: 100,   // Metade do width/height para ficar redondo
    borderWidth: 2,      // Opcional: uma borda para destacar
    borderColor: '#dbd801',
    marginTop: 20, }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  estilotexto: {
    color: '#dbd801',
    fontSize: 20,
    fontWeight: 'bold',
  },
  
});
