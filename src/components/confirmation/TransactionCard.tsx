import { View, Text } from 'react-native'
import React from 'react'
import { Image } from 'expo-image';

const TransactionCard = () => {
  return (
    <View className="mb-[28px]">
      <Text className="text-[22px] font-semibold mb-[22px]">Transaction Detail</Text>

      <View className="h-[6px]" />

      <View className="flex-row justify-between items-center mb-[20px]">
        <Text className="text-[#7B7B7B]">Transaction ID</Text>
        <Text className="text-[#111] font-medium text-[16px]">#T000001</Text>
      </View>

      <View className="flex-row justify-between items-center mb-[20px]">
        <Text className="text-[#7B7B7B]">Transaction Date</Text>
        <Text className="text-[#111] font-medium text-[16px]">01 Jan 2024 - 10:30 am</Text>
      </View>

      <View className="flex-row justify-between items-center mb-[20px]">
        <Text className="text-[#7B7B7B]">Payment Method</Text>
        <View className="flex-row items-center">
          <Image
            source={require("@/assets/images/mastercard.png")}
            style={{ width: 28, height: 20 }}
            contentFit='contain'
            className="mr-[10px]"
          />
          <Text>
            123 **** *****225
          </Text>
        </View>
      </View>

      <View className="border-b-[1px] border-dashed border-[#DDD] mb-[20px]" />

      <View className="flex-row justify-between items-center mb-[20px]">
        <Text className="text-[#7B7B7B]">Amount</Text>
        <Text className="text-[#111] font-medium text-[16px]">$1400</Text>
      </View>

      <View className="flex-row justify-between items-center mb-[20px]">
        <Text className="text-[#7B7B7B]">Tax</Text>
        <Text className="text-[#111] font-medium text-[16px]">$0</Text>
      </View>

      <View className="border-dashed" />

      <View className="flex-row justify-between items-center mb-[20px]">
        <Text className="text-[20px] font-semibold text-[#111]">Total amount</Text>
        <Text className="text-[20px] font-semibold text-[#111]">$1450</Text>
      </View>

    </View>
  )
}

export default TransactionCard