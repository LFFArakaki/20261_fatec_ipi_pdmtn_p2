import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [busca, setBusca] = useState('');
  const [tipoBusca, setTipoBusca] = useState('');
  const [nomeComum, setNomeComum] = useState('');
  const [nomeOficial, setNomeOficial] = useState('');
  const [nomeRusso, setNomeRusso] = useState('');
  const [mapa, setMapa] = useState('');
  const [bandeira, setBandeira] = useState('');

  const BuscaPais = async () => {
    const resposta = await fetch(
      `https://restcountries.com/v3.1/name/${busca}`
    );
    const pais = await resposta.json();
    if (pais.message){
      setNomeComum(pais.message);
      setTipoBusca(pais.message);
    }
    else{
      setNomeComum(pais[0].name.common);
      setNomeOficial(pais[0].name.official);
      setNomeRusso(pais[0].translations.rus.common);
      setMapa(pais[0].maps.openStreetMaps);
      setTipoBusca('País');
    }
  };
  const BuscaCapital = async () => {
    const resposta = await fetch(
      `https://restcountries.com/v3.1/capital/${busca}`
    );
    const pais = await resposta.json();
    if (pais.message){
      setNomeComum(pais.message);
      setTipoBusca(pais.message);
    }
    else{
      setNomeComum(pais[0].name.common);
      setNomeOficial(pais[0].name.official);
      setBandeira(pais[0].flags.png);
      setTipoBusca('Capital');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.div}>
        <Text style={styles.title}>BUSCA DE PAÍSES</Text>
        <Text style={styles.subtitle}>Pesquise um país pelo seu nome ou nome de sua capital para obter informações sobre ele</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: France"
          placeholderTextColor='#909090'
          value={busca}
          onChangeText={setBusca}
        />
        <div style={styles.buttonDiv}>
          <Pressable style={styles.button} onPress={BuscaPais}>
            <Text style={styles.textButton}>BUSCAR POR NOME</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={BuscaCapital}>
            <Text style={styles.textButton}>BUSCAR POR CAPITAL</Text>
          </Pressable>
        </div>
          <View style={styles.resultDiv}>
            <Text style={styles.title}>Informações sobre: {nomeComum}</Text>
            <Text style={styles.title}>Tipo de busca: {tipoBusca}</Text>
            {tipoBusca === 'País' && (
                <View>
                  <Text style={styles.subtitle}>Nome comum:</Text>
                  <Text style={styles.text}>{nomeComum}</Text>
                  <Text style={styles.subtitle}>Nome oficial:</Text>
                  <Text style={styles.text}>{nomeOficial}</Text>
                  <Text style={styles.subtitle}>Nome em russo:</Text>
                  <Text style={styles.text}>{nomeRusso}</Text>
                  <Text style={styles.subtitle}>Mapa:</Text>
                  <Text style={styles.text}><a href={mapa}>{mapa}</a></Text>
                </View>
              )}
              {tipoBusca === 'Capital' && (
                <View>
                  <Text style={styles.subtitle}>Nome oficial:</Text>
                  <Text style={styles.text}>{nomeOficial}</Text>
                  <Text style={styles.subtitle}>Bandeira:</Text>
                  {bandeira ? (
                    <Image source={{uri: bandeira}} style={{width: 200, height: 100}} />
                  ) : (
                    <Text style={styles.text}>A bandeira não está disponível</Text>
                  )}
                </View>
              )}
          </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  div: {
    flex: 1,
    width: '100%',
    padding: 20,
    backgroundColor: '#77ddff',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonDiv: {
    display: 'flex',
    flexDirection: 'row',
    width: '50%',
    backgroundColor: '#77ddff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15
  },
  title: {
    color: 'black',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 3
  },
  subtitle: {
    color: 'black',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 20
  },
  input: {
    width: '50%',
    height: 40,
    borderColor: 'black',
    backgroundColor: 'white',
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    marginTop: 20,
    color: 'black'
  },
  button: {
    backgroundColor: '#f5a525da',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 3,
    marginTop: 10,
    width: '25%'
  },
  hoveredButton: {
    backgroundColor: '#f3b859da',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 3,
    marginTop: 10,
    width: '25%'
  },
  textButton: {
    fontWeight: 'bold',
    fontSize: 18
  },
  resultDiv: {
    flex: 1,
    width: '30%',
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 50,
    marginBottom: 200,
    backgroundColor: '#d4d4d4a3',
    alignItems: 'center',
    justifyContent: 'center'
  },
  text: {
    fontSize: 16,
    marginBottom: 5
  }
});