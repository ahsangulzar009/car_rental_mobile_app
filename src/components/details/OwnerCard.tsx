import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { detailsData } from '@/utils/detailsData'
import { Ionicons } from '@react-native-vector-icons/ionicons'

export default function OwnerCard() {
  return (
    <View className="flex-row items-center rounded-2xl bg-[#F7F8F9] p-3">
      <Image
        source={detailsData.owner.image}
        style={{ width: 52, height: 52, borderRadius: 26 }}
      />

      <View className="ml-3 flex-1 flex-row items-center">
        <Text
          numberOfLines={1}
          className="mr-1 shrink text-[18px] font-semibold text-[#202629]"
        >
          {detailsData.owner.name}
        </Text>
        <Ionicons name="checkmark-circle" size={18} color="#0A84FF" />
      </View>

      <Pressable className="ml-2 size-[44px] items-center justify-center rounded-full bg-white active:opacity-70">
        <Ionicons name="call-outline" size={20} color="#202629" />
      </Pressable>
      <Pressable className="ml-2 size-[44px] items-center justify-center rounded-full bg-[#202629] active:opacity-70">
        <Ionicons name="chatbubble-ellipses-outline" size={20} color="#FFF" />
      </Pressable>
    </View>
  )
}