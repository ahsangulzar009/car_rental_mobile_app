import { View, Text } from 'react-native'
import React from 'react'

const StepIndicator = () => {
  return (
    <View className="mb-[28px]">
      <View className="flex-row justify-bewtween items-center">
        <View className="size-[18px] rounded-full border-[4px] border-[#202629]"/>
        <View className="flex-1 h-[2px] bg-[#202629] mx-[8px]"/>
        <View className="size-[18px] rounded-full bg-[#202629]"/>
        <View className="flex-1 h-[2px] bg-[#202629] mx-[8px]"/>
        <View className="size-[18px] rounded-full bg-[#202629]"/>
      </View>

    <View className="flex-row justify-between mt-[10px]">
      <Text className="font-semibold text-[13px]">Booking details</Text>
      <Text className="text-[#888] text-[13px]">Payment methods</Text>
      <Text className="text-[#888] text-[13px]">Confirmation</Text>
    </View>

    </View>
  )
}

export default StepIndicator