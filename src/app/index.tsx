import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const router = useRouter();
return (
    <SafeAreaView style={styles.container}>
        <Image source={require('../../assets/images/hobbyscoop-logo.png')} style={styles.logo} resizeMode="contain" />
        <Text style={styles.title}>Live repeaters</Text>
                  
           <Pressable style={({ pressed }) => [styles.liveButton, pressed && styles.liveButtonPressed]} onPress={() => router.push('/pi2nos')}>
                <Text style={styles.liveButtonText}>PI2NOS</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.liveButton, pressed && styles.liveButtonPressed]} onPress={() => router.push('/pi3utr')}>
            <Text style={styles.liveButtonText}>PI3UTR</Text> 
              </Pressable>
              <Pressable style={({ pressed }) => [styles.liveButton, pressed && styles.liveButtonPressed]} onPress={() => router.push('/informatie')}>
              <Text style={styles.liveButtonText}>Informatie</Text>
              </Pressable>  
       
    </SafeAreaView>
      );
    }
    
   const styles = StyleSheet.create({
     container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
     },
     logo: {
        width: 300,
        height: 90,
        marginBottom: 20,
     },
     title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#700b0b',
        marginBottom: 20,
        },
     subtitle: {
        fontSize: 26,
       fontWeight: 'bold',
        color: '#222222',
        textAlign: 'center',
        marginBottom: 12,
     },
     description: {
        fontSize: 18,
        color: '#FFFFFF',
        textAlign: 'center',
        },
        liveButton: {
        backgroundColor: '#ED1C24',
        width: '82%',
        minHeight: 54,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        borderRadius: 12,
        marginTop: 14,
       },
        liveButtonText: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        }, 
        liveButtonPressed: {
        backgroundColor: '#B5121B',
        opacity: 0.85, 
        transform: [{ scale: 0.98 }],
        },          
        });