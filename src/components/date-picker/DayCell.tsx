import { View, Text, Pressable } from 'react-native'
import React from 'react'


interface Props{
  day: number;
  selected: boolean;
  inRange: boolean;
  onPress: (day: number)=>void
}

export default function DayCell(
  {day, selected, inRange, onPress} : Props
) {
  return (
   <Pressable
    onPress={()=>onPress(day)}
    className={`w-[14.285%] h-[52px] justify-center items-center ${inRange && "bg-[#ECECEC]"}`}
   >
    <View className={`size-[38px] rounded-full justify-center items-center ${selected && "bg-[#23292B]"}`}>
      <Text className={`text-[16px] text-[#111] font-medium ${selected && "text-[#FFF]"}`}>
        {day}
      </Text>
    </View>
   </Pressable>
  )
}