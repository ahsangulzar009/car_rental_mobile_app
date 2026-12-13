import { View, Text } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { Ionicons } from '@react-native-vector-icons/ionicons'

interface Props {
  image: { uri: string }
  name: string
  rating: string
  review: string
}

export default function ReviewCard({ image, name, rating, review }: Props) {
  return (
    <View className="w-[338px] rounded-2xl border border-[#EEF0F2] bg-[#F7F8F9] p-4">
      <View className="flex-row items-center">
        <Image
          source={image}
          style={{ width: 42, height: 42, borderRadius: 21 }}
        />

        <Text
          numberOfLines={1}
          className="mx-3 flex-1 text-[16px] font-semibold text-[#202629]"
        >
          {name}
        </Text>

        <View className="flex-row items-center rounded-full bg-white px-2 py-1">
          <Ionicons name="star" size={13} color="#F5A623" />
          <Text className="ml-1 text-[13px] font-bold text-[#202629]">{rating}</Text>
        </View>
      </View>

      <Text numberOfLines={3} className="mt-3 text-[14px] leading-[21px] text-[#6B7278]">
        {review}
      </Text>
    </View>
  )
}