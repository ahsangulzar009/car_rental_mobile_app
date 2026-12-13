import { Text, Pressable } from 'react-native'
import React from 'react'

interface Props {
  title: string;
  selected: boolean;
  onPress: () => void;
}

export default function FilterChip({ title, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`mx-1 h-11 flex-auto items-center justify-center rounded-xl border px-2 active:opacity-85 ${
        selected ? "border-[#202629] bg-[#202629]" : "border-[#E6E8EB] bg-white"
      }`}
    >
      <Text
        numberOfLines={1}
        className={`text-[14px] font-semibold ${selected ? "text-white" : "text-[#6B7278]"}`}
      >
        {title}
      </Text>
    </Pressable>
  )
}