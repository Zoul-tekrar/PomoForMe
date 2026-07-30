import { Pressable, Text, View } from "react-native";

import { combinations, Combination } from "@/data/combinations";
import { useEffect, useRef, useState } from "react";

export type TimerState = "Idle" | "Running" | "Paused";

export default function HomeScreen() {
  const [combination, setCombination] = useState<Combination>(combinations[0]);
  const [timerState, setTimerState] = useState<TimerState>("Idle");
  const timerId = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerId.current !== null) {
        clearTimeout(timerId.current);
      }
    };
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-orange-500">
      <Text className="text-3xl text-indigo-700 text-center">
        {combination.punches.join(" → ")}
      </Text>
      <Pressable
        className="mt-8 rounded-xl bg-white px-6 py-4"
        onPress={timerState !== "Running" ? start : pause}
      >
        <Text className="font-bold text-neutral-900">
          {timerState === "Running" ? "Pause" : "Start"}
        </Text>
      </Pressable>
    </View>
  );

  function start() {
    if (timerId.current !== null) {
      return;
    }
    setTimerState("Running");
    tick();
  }

  function pause() {
    setTimerState("Paused");
    if (timerId.current != null) {
      clearTimeout(timerId.current);
      timerId.current = null;
    }
  }

  function tick() {
    timerId.current = setTimeout(() => {
      showNextCombination();
      tick();
    }, 2000);
  }

  function showNextCombination() {
    const randomNumber = Math.random() * 100;
    let sum = 0;

    for (const combination of combinations) {
      sum += combination.weight;

      if (randomNumber < sum) {
        setCombination(combination);
        break;
      }
    }
  }
}
