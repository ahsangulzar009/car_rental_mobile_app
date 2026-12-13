import { View, Text, Pressable } from 'react-native'
import React, { ComponentProps } from 'react'
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Image } from 'expo-image';

interface Props {
  item: {
    id: string;
    name: string;
    logo: string
  }
}

export default function BrandItem({ item }: Props) {
  const isSelected = item.name === "ALL"
  return (
    <Pressable
      className={`active:opacity-80 flex-row items-center mr-[16px] px-[12px] py-[8px] rounded-lg bg-transparent ${isSelected && "bg-[#22292B]"}`}
    >
      <View className={`size-[42px] rounded-md bg-[#000] justify-center items-center ${isSelected && "bg-[#FFF]"}`}>
        <Image
          source={item.logo}
          contentFit="contain"
          tintColor={isSelected ? "#FFF" : "#000"}
          style={{ width: 24, height: 24 }}
        />
      </View>

      <Text
        numberOfLines={1}
        className={`ml-[10px] text-[15px] font-semibold text-[#666] ${isSelected && "text-[#FFF]"}`}
      >
        {item.name}
      </Text>
    </Pressable>
  )
}