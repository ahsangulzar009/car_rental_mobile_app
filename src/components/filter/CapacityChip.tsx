import { Text, Pressable } from 'react-native'
import React from 'react'

interface Props {
  title: string;
  selected: boolean;
  onPress: () => void;
}

export default function CapacityChip({ title, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`h-12 min-w-[76px] items-center justify-center rounded-xl border px-3 active:opacity-85 ${
        selected ? "border-[#202629] bg-[#202629]" : "border-[#E6E8EB] bg-white"
      }`}
    >
      <Text className={`text-[14px] font-semibold ${selected ? "text-white" : "text-[#6B7278]"}`}>
        {title} Seats
      </Text>
    </Pressable>
  )
}