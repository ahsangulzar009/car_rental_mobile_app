import { View, Text } from 'react-native'
import React from 'react'
import { Ionicons } from '@react-native-vector-icons/ionicons';

interface Props{
  time: string;
  period: string;
  active?: boolean;
}

const TimeInput = ({time, period, active}: Props) => {
  return (
    <View className={`w-[150px] h-[46px] rounded-xl border-[1px] border-[#DDD] flex-row items-center justify-center ${active && "bg-[#23292B] border"}`}>
      <Ionicons name="time-outline" size={20} color={active ? "#FFF" : "#999"}/>
      <View className="w-[1px] h-[18px] bg-[#DDD] mx-[10px]"/>
      <Text className={`text-[16px] font-semibold mr-[6px] ${active && "#FFF"}`}>{time}</Text>
      <Text className={`font-medium text-[#666] ${active && "#FFF"}`}>{period}</Text>
    </View>
  )
}

export default TimeInput