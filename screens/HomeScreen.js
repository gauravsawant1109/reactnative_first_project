import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import HomeStyles from "../Style/Homestyle";

export default function HomeScreen({ navigation }) {
  return (
    <View style={HomeStyles.container}>
      <Text style={HomeStyles.title}>Welcome to Home Page</Text>

      <Button
        title="Go to Contact Details"
        onPress={() => navigation.navigate("ContactDetails")}
      />

      <View style={HomeStyles.buttonSpacing}>
        <Button
          title="About"
          onPress={() => navigation.navigate("About")}
        />
      </View>
    </View>
  );
}


