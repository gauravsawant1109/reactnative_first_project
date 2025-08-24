import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import axios from "axios";
import Aboutstyle from "../Style/Aboutstyle";

export default function AboutScreen() {
  const [content, setContent] = useState("Loading.....");

  const fetchData = async () => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts/2");
      console.log('response-------->', response)
      setContent(response.data.body);
    } catch (error) {
      setContent("Failed to fetch content.");
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <View style={Aboutstyle.container}>
      <Text style={Aboutstyle.header}>This is About Page</Text>
      <Text style={Aboutstyle.text}>Developer: Gaurav Sawant</Text>
      <Text style={[Aboutstyle.text, Aboutstyle.center]}>
        {content}
      </Text>
    </View>
  );
}
