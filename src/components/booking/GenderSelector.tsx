import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'

const GenderSelector = () => {
  const [gender, setGender] = useState("Male")
  return (
    <View>
      <Text className="text-[20px] font-semibold mb-[14px]">Gender</Text>

      <View className="flex-row justify-between mb-[28px]">
        {
          ["Male", "Female", "Others"].map((g)=>(
            <Pressable
              key={g}
              className={`rounded-3xl px-8 py-2.5 border border-[#DDD] justify-center items-center ${gender === g && "bg-[#000]"}`}
              onPress={()=>setGender(g)}
            >
              <Text className={`text-[14px] ${gender === g && "text-[#FFF]"}`}>{g}</Text>
            </Pressable>
          ))
        }
      </View>
    </View>
  )
}

export default GenderSelector