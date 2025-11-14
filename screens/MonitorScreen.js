import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function MonitorScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live Monitoring</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Live Heart Rate</Text>
        <Text style={styles.value}>89 bpm</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Real-time Steps</Text>
        <Text style={styles.value}>124 steps</Text>
      </View>

      <TouchableOpacity style={styles.stopBtn}>
        <Text style={styles.buttonText}>Stop Monitoring</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.refreshBtn}>
        <Text style={styles.refreshText}>Refresh</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  heading: { fontSize: 26, fontWeight: "bold", marginVertical: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginVertical: 10,
    elevation: 4,
  },
  label: { fontSize: 18, color: "#555" },
  value: { fontSize: 30, fontWeight: "bold", marginTop: 5 },
  stopBtn: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  refreshBtn: {
    marginTop: 15,
    padding: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  refreshText: { color: "#007bff", fontSize: 18 },
});
