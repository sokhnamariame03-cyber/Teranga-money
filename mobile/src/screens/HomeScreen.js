import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Solde principal</Text>
        <Text style={styles.balance}>25 000 XOF</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.btnText}>Envoyer</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.btnText}>Payer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#008080', padding: 25, borderRadius: 15, marginTop: 40 },
  cardLabel: { color: '#e0e0e0', fontSize: 14 },
  balance: { color: '#fff', fontSize: 32, fontWeight: 'bold', marginTop: 10 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  actionBtn: { backgroundColor: '#fff', padding: 15, borderRadius: 10, flex: 0.48, alignItems: 'center' },
  btnText: { color: '#008080', fontWeight: 'bold' },
});