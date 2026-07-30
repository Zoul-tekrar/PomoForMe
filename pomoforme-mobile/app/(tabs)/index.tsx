import { Pressable, Text, View } from "react-native";

import { combinations, Combination } from "@/data/combinations";
import { useState } from "react";

export default function HomeScreen() {
  const [combination, setCombination] = useState<Combination>(combinations[0]);

  return (
    <View className="flex-1 items-center justify-center bg-orange-500">
      <Text>{combination.punches.join(" → ")}</Text>
      <Pressable
        className="mt-8 rounded-xl bg-white px-6 py-4"
        onPress={showNextCombination}
      >
        <Text className="font-bold text-neutral-900">Next combination</Text>
      </Pressable>
    </View>
  );

  function showNextCombination() {
    const randomIndex = Math.floor(Math.random() * combinations.length);
    setCombination(combinations[randomIndex]);
  }
}
