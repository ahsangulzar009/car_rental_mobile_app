import { View, Text, Pressable } from 'react-native'
import React from 'react'

interface Props {
  color: string;
  label: string;
  selected: boolean;
  onPress: () => void;
}

export default function ColorItem({ color, label, selected, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="w-[70px] items-center active:opacity-80">
      <View
        className={`size-[44px] items-center justify-center rounded-full border-2 ${
          selected ? "border-[#202629]" : "border-transparent"
        }`}
      >
        <View
          className="size-[34px] rounded-full border border-[#E6E8EB]"
          style={{ backgroundColor: color }}
        />
      </View>

      <Text
        className={`mt-2 text-[13px] ${selected ? "font-semibold text-[#202629]" : "text-[#8A9096]"}`}
      >
        {label}
      </Text>
    </Pressable>
  )
}