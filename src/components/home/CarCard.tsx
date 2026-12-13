import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Image } from 'expo-image';


interface Props {
  item: {
    id: string;
    name: string;
    image: string;
    rating: string;
    location: string;
    seats: number;
    price: number;
  }
}

export default function CarCard({ item }: Props) {
  return (
    <Pressable
      className="active:opacity-90 w-[340px] bg-[#FFF] rounded-lg border-[1px] border-[#E5E5E5] mr-[18px] overflow-hidden"
    >
      <Pressable className="absolute top-[12px] right-[12px] size-[38px] rounded-lg bg-[#FFF] justify-center items-center z-[10px] ">
        <Ionicons name="heart-outline" size={22} color="#333" />
      </Pressable>

      <Image
        source={item.image}
        contentFit="contain"
        style = {{ width: "100%", height: 170, backgroundColor: "#F7F7F7" }}
      />

      <View className="p-[16px]">
        <Text className="text-[30px] font-semibold text-[#111] mb-[10px]">{item.name}</Text>
        <View className="flex-row items-center mb-[12px]">
          <Text className="text-[18px] font-medium text-[#555]">{item.rating}</Text>
          <Ionicons name="star" size={16} color="#FFB100" style={{ marginLeft: 6 }} />
        </View>
        <View className="flex-row items-center mb-[15px]">
          <Ionicons name="location-outline" size={18} color="#777" />
          <Text className="text-[16px] text-[#777] ml-[6px]">{item.location}</Text>
        </View>
        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center">
            <Ionicons name="people-outline" size={20} color="#777" />
            <Text className="ml-[5px] text-[16px] text-[#666] font-medium">{item.seats} Seats</Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name="logo-usd" size={18} color="#777" />
            <Text className="text-[18px] font-semibold text-[#111]">${item.price}/Day</Text>
          </View>
        </View>
      </View>
    </Pressable>
  )
}