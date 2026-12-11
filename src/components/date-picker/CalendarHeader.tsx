import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@react-native-vector-icons/ionicons';

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

interface Props {
  month: number;
  year: number;
  onPrev: () => void;
  onNext: () => void;
}

const CalendarHeader = (
  { month, year, onPrev, onNext }: Props
) => {
  return (
    <View className="flex-row justify-between items-center mb-[22px]">
      <Pressable onPress={onPrev}>
        <Ionicons name="chevron-back" size={24}/>
      </Pressable>

      <Text className="font-semibold text-[24px]">
        {months[month]} {year}
      </Text>

      <Pressable onPress={onNext}>
        <Ionicons name="chevron-forward" size={24}/>
      </Pressable>
    </View>
  )
}

export default CalendarHeader