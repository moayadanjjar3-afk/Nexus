import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    < >
      <View
        style={{
          // flex: 1,
          height: "5%",
          backgroundColor: "#030303a8",
        }}
      >
        <StatusBar style="dark" />
      </View>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, statusBarStyle: "inverted" }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </>        
  );
}
