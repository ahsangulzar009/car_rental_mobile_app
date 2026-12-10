import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import DateRangeCard from './DateRangeCard';

const DateSelector = () => {
  const [type, setType] = useState("Day")
  return (
    <View>
      <Text className="text-[20px] font-semibold mb-[16px]">Rental Date & Time</Text>

      <View className="flex-row justify-between">
        {
          ["Hour", "Day", "Weekly", "Monthly"].map((item) => (
            <Pressable
              key={item}
              className={`rounded-3xl px-6 py-2 border border-[#DDD] justify-center items-center ${type === item && "bg-[#000]"}`}
              onPress={() => setType(item)}
            >
              <Text className={`text-[14px] ${type === item && "text-[#FFF]"}`}>
                {item}
              </Text>
            </Pressable>
          ))
        }
      </View>
      <DateRangeCard />
    </View>
  )
}

export default DateSelector