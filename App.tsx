import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, Pressable, StatusBar, ScrollView } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const [info, setInfo] = useState(false);
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F6FD" />
      <ScrollView contentContainerStyle={s.page}>
        <View style={s.header}>
          <View style={s.logo}><Text style={s.logoText}>M</Text></View>
          <Text style={s.brand}>MOBILE STUDIO</Text>
          <Text style={s.tag}>TEST APK</Text>
        </View>
        <View style={s.hero}>
          <Text style={s.eyebrow}>TON PREMIER PROJET ANDROID</Text>
          <Text style={s.title}>Bonjour !</Text>
          <Text style={s.subtitle}>Bienvenue dans ta première application mobile créée avec React Native.</Text>
          <View style={s.card}>
            <Text style={s.label}>COMPTEUR INTERACTIF</Text>
            <Text style={s.number}>{count}</Text>
            <Text style={s.hint}>Appuie sur le bouton pour le faire évoluer.</Text>
            <Pressable style={s.primary} onPress={() => setCount(v => v + 1)}><Text style={s.primaryText}>+ Ajouter un point</Text></Pressable>
            <Pressable style={s.secondary} onPress={() => setCount(0)}><Text style={s.secondaryText}>Réinitialiser</Text></Pressable>
          </View>
          <Pressable style={s.infoButton} onPress={() => setInfo(v => !v)}><Text style={s.secondaryText}>{info ? 'Masquer les informations' : 'À propos de l’application'}</Text></Pressable>
          {info && <View style={s.infoCard}><Text style={s.infoTitle}>Mon Premier APK · Version 1.0.0</Text><Text style={s.hint}>Prototype local de validation. Aucun compte ni paiement n’est demandé.</Text></View>}
        </View>
        <Text style={s.footer}>Créé pour tester la chaîne Android · 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
 safe:{flex:1,backgroundColor:'#F3F6FD'},page:{flexGrow:1,padding:22,justifyContent:'space-between'},
 header:{flexDirection:'row',alignItems:'center',gap:10,marginTop:12},
 logo:{width:42,height:42,borderRadius:14,backgroundColor:'#173B8F',alignItems:'center',justifyContent:'center'},
 logoText:{color:'#fff',fontSize:22,fontWeight:'900'},brand:{color:'#19315F',fontWeight:'900',letterSpacing:1.2,fontSize:12,flex:1},
 tag:{backgroundColor:'#E1EAFE',color:'#244A9B',padding:8,borderRadius:20,fontSize:10,fontWeight:'900'},
 hero:{marginTop:55},eyebrow:{color:'#5271B4',fontWeight:'900',letterSpacing:1.3,fontSize:11,marginBottom:12},
 title:{color:'#14264A',fontSize:42,fontWeight:'900'},subtitle:{color:'#5A6780',fontSize:16,lineHeight:24,marginTop:10,marginBottom:28},
 card:{backgroundColor:'#fff',borderRadius:24,padding:22,elevation:4},label:{color:'#66799F',fontSize:11,fontWeight:'900',letterSpacing:1},
 number:{color:'#173B8F',fontSize:64,fontWeight:'900',marginTop:8},hint:{color:'#73809A',fontSize:13,marginBottom:20,lineHeight:20},
 primary:{backgroundColor:'#2457C5',borderRadius:14,padding:16,alignItems:'center'},primaryText:{color:'#fff',fontWeight:'900',fontSize:15},
 secondary:{padding:14,alignItems:'center',marginTop:4},secondaryText:{color:'#34518B',fontWeight:'800'},
 infoButton:{padding:17,alignItems:'center',marginTop:16,borderWidth:1,borderColor:'#D4DFF5',borderRadius:14},
 infoCard:{backgroundColor:'#E8EEFC',borderRadius:16,padding:16,marginTop:12},infoTitle:{color:'#1C356D',fontWeight:'900',marginBottom:6},
 footer:{color:'#98A4BA',textAlign:'center',fontSize:11,marginTop:38,marginBottom:12}
});
