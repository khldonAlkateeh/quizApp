import { createContext, useContext, useEffect, useState } from "react";
import questions from "../../assets/data/dummyData.json";
import AsyncStorage from "@react-native-async-storage/async-storage";

const QuizContext = createContext();

export default function QuizProvider({ children }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState();

  const question = questions[currentQuestionIndex];
  const totallQuestions = questions.length;
  const [bestScore, setBestScore] = useState(0);
  const isFinished = currentQuestionIndex >= questions.length;

  useEffect(() => {
    if (isFinished == true && score > bestScore) {
      setBestScore(score);
      saveBestScore(score);
    }
  }, [isFinished]);

  useEffect(() => {
    loadBestScore();
  }, []);

  const Next = () => {
    if (selectedOption === question.correctAnswer) {
      setScore((score) => score + 1);
    }

    setCurrentQuestionIndex((index) => index + 1);
  };

  const reset = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption();
  };

  const saveBestScore = async (value) => {
    try {
      await AsyncStorage.setItem("best-score", value.toString());
    } catch (e) {
      // saving error
    }
  };
  const loadBestScore = async () => {
    try {
      const value = await AsyncStorage.getItem("best-score");
      if (value !== null) {
        setBestScore(parseInt(value));
      }
    } catch (e) {
      // error reading value
    }
  };

  return (
    <QuizContext.Provider
      value={{
        question,
        currentQuestionIndex,
        setSelectedOption,
        totallQuestions,
        Next,
        selectedOption,
        setSelectedOption,
        score,
        reset,
        bestScore,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export const useQuizContext = () => {
  return useContext(QuizContext);
};
