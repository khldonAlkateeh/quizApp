import { Pressable, StyleSheet, Text, View } from "react-native";
import { useQuizContext } from "../providers/QuizProvider";

export default function AnswerOption({ option }) {
  const { selectedOption, setSelectedOption } = useQuizContext();
  const isSelected = selectedOption == option;
  console.log("re-render option");
  return (
    <Pressable
      onPress={() => setSelectedOption(option)}
      style={styles.answersContainer}
    >
      <Text
        style={[styles.answer, isSelected && { backgroundColor: "#3fd665ff" }]}
      >
        {option}
      </Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  answersContainer: {
    gap: 10,
  },
  answer: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
});
