import { useFonts } from "expo-font";
import React from "react";
import { ActivityIndicator, StyleSheet, Text } from "react-native";

const CustomText = ({ children, style, ...props }: any) => {
  const [fontsLoaded] = useFonts({
    // Make sure the path to your .ttf file is correct
    "Tajawal-Bold": require("../assets/fonts/Tajawal-Bold.ttf"),
    "Tajawal-Regular": require("../assets/fonts/Tajawal-Regular.ttf"),
    "Tajawal-Medium": require("../assets/fonts/Tajawal-Medium.ttf"),
  });

  if (!fontsLoaded) {
    return <ActivityIndicator size="small" color="#333" />;
  }

  return (
    <Text style={[styles.defaultStyle, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  defaultStyle: {
    fontFamily: "Tajawal-Regular",
    fontSize: 16,
    color: "#333",
    textAlign: "right", // Default for Arabic
  },
});

export default CustomText;
