import { View, Text, StyleSheet, Pressable } from "react-native";
import QuestionCard from "../component/QuestionCard";
import { SafeAreaView } from "react-native-safe-area-context";
import Card from "../component/Card";
import CustomButton from "../component/CustomButton";
import { Component, use, useEffect, useState } from "react";
import { useQuizContext } from "../providers/QuizProvider";

export default function QuizeScreen() {
  const {
    question,
    currentQuestionIndex,
    totallQuestions,
    Next,
    score,
    reset,
    bestScore,
  } = useQuizContext();

  return (
    <SafeAreaView style={styles.container}>
      {/* header */}
      <Text style={{ textAlign: "center", color: "#005055" }}>
        Question {currentQuestionIndex + 1}/{totallQuestions}
      </Text>

      {question ? (
        <>
          <QuestionCard question={question} />
          <CustomButton title="Next" onPress={Next} />
        </>
      ) : (
        <>
          <Card title={"Well Done"}>
            <Text>
              your correct answers {score}/{totallQuestions}
            </Text>
            <Text>your best score {bestScore}</Text>
          </Card>
          <CustomButton title="Reset" onPress={reset} />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFEF4",
    justifyContent: "space-between",
    padding: 20,
  },
});
