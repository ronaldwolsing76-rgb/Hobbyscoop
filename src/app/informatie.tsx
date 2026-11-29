import { Pressable, StyleSheet, Text } from 'react-native';
import * as Linking from 'expo-linking';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { useRouter } from 'expo-router';

export default function LiveScreen() {
   const router = useRouter(); 
   return (
    <SafeAreaView style={styles.container}>  
      <Pressable style={styles.backButton} onPress={() => router.back()}>
      <Text style={styles.backButtonText}>‹ Hobbyscoop</Text>
      </Pressable>
      <WebView source={{ uri: 'https://www.hobbyscoop.nl/' }} style={{ flex: 1 }} />
     </SafeAreaView>
    );
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#FFFFFF',
},
backButton: {
backgroundColor: '#ED1C24',
paddingVertical: 12,
paddingHorizontal: 16,
},
backButtonText: {
color: '#FFFFFF',
fontSize: 18,
fontWeight: 'bold',
},
title: {
fontSize: 42,
fontWeight: 'bold',
color: '#ED1C24',
},
});