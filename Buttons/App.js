import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableHighlight,
  TouchableOpacity,
  TouchableNativeFeedback,
  Platform,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [curtido, setCurtido] = useState(false);

  const abrirSite = () => Linking.openURL('https://reactnative.dev');
  const abrirGithub = () => Linking.openURL('https://github.com/Anafla03');

  const alternarCurtida = () => {
    setCurtido(!curtido);
  };

  const toqueLongo = () => {
    setCurtido(false);
  };

  return (
    <View style={styles.container}>
      <TouchableHighlight
        style={styles.botaoHighlight}
        underlayColor="#0d47a1"
        onPress={abrirSite}
        onLongPress={() => console.log('Segurou o Highlight')}
      >
        <Text style={styles.textoBotao}>Abrir React Native</Text>
      </TouchableHighlight>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={alternarCurtida}
        onLongPress={toqueLongo}
      >
        <View style={styles.gradientWrapper}>
          <LinearGradient
            colors={curtido ? ['#4caf50', '#81c784'] : ['#ff4081', '#f50057']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientBackground}
          >
            <Ionicons
              name={curtido ? 'checkmark-circle' : 'heart'}
              size={22}
              color="#fff"
              style={styles.icon}
            />
            <Text style={styles.textoBotao}>
              {curtido ? 'Curtido ❤️' : 'Curtir'}
            </Text>
          </LinearGradient>
        </View>
      </TouchableOpacity>

      {Platform.OS === 'android' ? (
        <TouchableNativeFeedback
          background={TouchableNativeFeedback.Ripple('#00c853', false)}
          onPress={abrirGithub}
          onLongPress={() => console.log('Segurou o NativeFeedback')}
        >
          <View style={styles.botaoNative}>
            <Ionicons name="logo-github" size={22} color="#fff" style={styles.icon} />
            <Text style={styles.textoBotao}>Abrir GitHub</Text>
          </View>
        </TouchableNativeFeedback>
      ) : (
        <TouchableOpacity
          style={[styles.botaoNative, { backgroundColor: '#00c853' }]}
          activeOpacity={0.6}
          onPress={abrirGithub}
          onLongPress={() => console.log('Segurou o NativeFeedback')}
        >
          <Ionicons name="logo-github" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.textoBotao}>Abrir GitHub</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
    padding: 16,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  icon: {
    marginRight: 10,
  },
  botaoHighlight: {
    backgroundColor: '#2196f3',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 10,
    elevation: 3,
  },
  gradientWrapper: {
    borderRadius: 30,
    overflow: 'hidden',
  },
  gradientBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  botaoNative: {
    backgroundColor: '#00c853',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 10,
    elevation: 4,
  },
});
