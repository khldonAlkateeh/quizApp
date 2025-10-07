import { Pressable, Text, StyleSheet, PressableProps } from "react-native";

export default function CustomButton({ title, ...PressableProps }) {
  console.log("custom button re-render ");

  return (
    <Pressable style={styles.buttonContainer} {...PressableProps}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: "#005055",
    padding: 15,
    borderRadius: 20,
  },
  buttonText: {
    textAlign: "center",
    fontSize: 20,
    color: "white",
    fontWeight: "500",
  },
});
