import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ContactDetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Contact Details</Text>
      <Text style={styles.text}>Name: Gaurav Sawant</Text>
      <Text style={styles.text}>Phone: +91 9876543210</Text>
      <Text style={styles.text}>Email: gaurav@example.com</Text>
      <Text style={styles.text}>Address: Mumbai, India</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});
