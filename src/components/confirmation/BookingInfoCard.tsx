import { View, Text } from 'react-native'
import React from 'react'

const BookingInfoCard = () => {
  return (
    <View className="border-[1px] border-[#E6E6E6] rounded-xl p-[20px] mb-[28px]">
      <Text className="text-[21px] font-semibold mb-[18px]">Booking information</Text>

      <View className="h-[1px] bg-[#ECECEC] mb-[18px]"/>

      <View className="flex-row justify-between mb-[18px]">
        <Text className="text-[#777] text-[16px]">Car Model</Text>
        <Text className="text-[#111] font-semibold text-[16px]">Tesla Model 3</Text>
      </View>

      <View className="flex-row justify-between mb-[18px]">
        <Text className="text-[#777] text-[16px]">Rental Date</Text>
        <Text className="text-[#111] font-semibold text-[16px]">19 Jan 2024 -  22 Jan 2024</Text>
      </View>

      <View className="flex-row justify-between mb-[18px]">
        <Text className="text-[#777] text-[16px]">Name</Text>
        <Text className="text-[#111] font-semibold text-[16px]">Nawaz Shareef</Text>
      </View>
    </View>
  )
}

export default BookingInfoCard