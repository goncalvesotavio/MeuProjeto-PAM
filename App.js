import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable, 
  SafeAreaView,
  StatusBar,
  Dimensions 
} from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f5f9" />
      <View style={styles.container}>

        <View style={styles.imageContainer}>
          <Image
            source={require('./assets/casual_dog.png')}
            style={styles.mainImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>Ótimo dia!</Text>
          <Text style={styles.subtitle}>Como deseja acessar?</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.googleButton,
              { opacity: pressed ? 0.8 : 1 }
            ]}
            onPress={() => console.log('Botão Google Pressionado')}
          >
            <Image
              source={require('./assets/Google.png')}
              style={styles.icon}
              resizeMode="contain"
            />
            <Text style={[styles.buttonText, styles.googleButtonText]}>
              Continuar com o Google
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.otherOptionsButton,
              { backgroundColor: pressed ? '#f0f0f0' : '#FFFFFF' }
            ]}
            onPress={() => console.log('Botão Outras Opções Pressionado')}
          >
            <Text style={[styles.buttonText, styles.otherOptionsButtonText]}>
              Outras opções
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f5f9',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  imageContainer: {
    flex: 0.5, 
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  mainImage: {
    width: width * 0.9, 
    height: '100%',
  },
  textContainer: {
    flex: 0.2, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c2c2c',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#5e5e5e',
    marginTop: 8,
    textAlign: 'center',
  },
  buttonContainer: {
    flex: 0.3, 
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    paddingVertical: 15,
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 3,
  },
  googleButton: {
    backgroundColor: '#00C851', 
  },
  otherOptionsButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  icon: {
    width: 22,
    height: 22,
    marginRight: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  googleButtonText: {
    color: '#FFFFFF',
  },
  otherOptionsButtonText: {
    color: '#2c2c2c',
  },
});
