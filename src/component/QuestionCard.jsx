import { View, Text, StyleSheet } from "react-native";
import AnswerOption from "./Answer";

import Card from "./Card";

import { useQuizContext } from "../providers/QuizProvider";
import { useEffect, useState } from "react";
import { useTimer } from "../hooks/useTimer";

export default function QuestionCard({ question }) {
  const { setSelectedOption, currentQuestionIndex, Next } = useQuizContext();
  const { time, startTimer, clearTimer } = useTimer(20, Next);

  useEffect(() => {
    startTimer();
    return () => {
      clearTimer();
    };
  }, [currentQuestionIndex]);

  useEffect(() => {
    if (time === 0) {
      Next();
    }
  }, [time]);

  return (
    <View style={{ gap: 15 }}>
      <Card title={question.title}>
        {question.answers.map((answer) => (
          <AnswerOption key={answer} option={answer} />
        ))}
      </Card>
      <Text style={{ textAlign: "center", color: "#005055" }}>{time} Sec</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  questionCard: {
    gap: 15,
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 40,
    borderRadius: 20,
    // shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,

    elevation: 6,
  },
  question: {
    fontSize: 30,
    fontWeight: "400",
  },
});
