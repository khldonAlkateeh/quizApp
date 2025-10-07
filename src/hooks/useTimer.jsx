import { useRef, useSyncExternalStore } from "react";
import { useState } from "react";
export const useTimer = (maxTime) => {
  const [time, setTime] = useState(maxTime);
  const interval = useRef();

  const startTimer = () => {
    setTime(maxTime);
    interval.current = setInterval(() => {
      setTime((time) => time - 1);
    }, 1000);
  };

  const clearTimer = () => {
    clearInterval(interval.current);
  };

  return { time, startTimer, clearTimer };
};
