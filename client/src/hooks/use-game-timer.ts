import { useState, useEffect, useCallback, useRef } from 'react';

export function useGameTimer(isActive: boolean = false) {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = useCallback(() => {
    if (intervalRef.current) return; // Already running
    
    const startTime = Date.now() - (timeElapsed * 1000);
    intervalRef.current = setInterval(() => {
      setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
  }, [timeElapsed]);

  const pause = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    pause();
    setTimeElapsed(0);
  }, [pause]);

  const stop = useCallback(() => {
    pause();
    return timeElapsed;
  }, [pause, timeElapsed]);

  useEffect(() => {
    if (isActive) {
      start();
    } else {
      pause();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, start, pause]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const formatTime = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }, []);

  return {
    timeElapsed,
    formattedTime: formatTime(timeElapsed),
    start,
    pause,
    reset,
    stop
  };
}
