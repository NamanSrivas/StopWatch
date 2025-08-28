import { useEffect, useRef, useState } from 'react';

export const useTimer = (initialTime = 0, countDown = false) => {
  const [time, setTime] = useState(initialTime);
  const [initial, setInitial] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTime(prev => {
        if (countDown) {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
          return prev - 1;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, countDown]);

  const start = () => {
    if (time > 0 || !countDown) setIsRunning(true);
  };

  const stop = () => setIsRunning(false);

  const reset = () => {
    setIsRunning(false);
    setIsFinished(false);
    setTime(countDown ? initial : 0);
  };

  const setInitialTime = (t) => {
    setInitial(t);
    setTime(t);
    setIsFinished(false);
  };

  return { time, isRunning, isFinished, start, stop, reset, setInitialTime };
};
