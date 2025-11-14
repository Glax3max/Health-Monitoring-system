import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Health Dashboard</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Steps Today</Text>
        <Text style={styles.value}>7,542</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Heart Rate</Text>
        <Text style={styles.value}>82 bpm</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Calories Burned</Text>
        <Text style={styles.value}>458 kcal</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Sleep Duration</Text>
        <Text style={styles.value}>6 hr 42 min</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Start Live Monitoring</Text>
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
  value: { fontSize: 24, fontWeight: "bold", marginTop: 5 },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
