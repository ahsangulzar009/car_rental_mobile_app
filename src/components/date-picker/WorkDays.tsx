import { View, Text } from 'react-native'
import React from 'react'


const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export default function WorkDays() {
  return (
    <View className="flex-row justify-between mb-[18px]"> 
      {
        DAYS.map((d)=>(
          <Text key={d} className="w-[36px] text-center font-semibold text-[#222]">{d}</Text>
        ))
      }
    </View>
  )
}