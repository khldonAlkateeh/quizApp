import { StatusBar } from "expo-status-bar";
import { use } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import QuizeScreen from "./src/app/QuizeScreen";
import QuizProvider from "./src/providers/QuizProvider";
export default function App() {
  return (
    <SafeAreaProvider>
      <QuizProvider>
        <QuizeScreen />
      </QuizProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
  },
});
