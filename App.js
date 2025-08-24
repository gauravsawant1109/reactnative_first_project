import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import ContactDetailsScreen from "./screens/ContactDetailsScreen";
import AboutScreen from './screens/AboutScreen'
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: "Home Page" }}
        />
        <Stack.Screen 
          name="ContactDetails" 
          component={ContactDetailsScreen} 
          options={{ title: "Contact Details" }}
        />
        <Stack.Screen 
          name="About" 
          component={AboutScreen} 
          options={{ title: "About" }}
        />
        <Stack.Screen 
          name="new change" 
          component={AboutScreen} 
          options={{ title: "new change" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
