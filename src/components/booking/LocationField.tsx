import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@react-native-vector-icons/ionicons';

const LocationField = () => {
  return (
    <View>
      <Text className="text-[20px] font-semibold mb-[10px]"> Car Location</Text>

      <Pressable className="h-[48px] border-[1px] border-[#E6E6E6] rounded-2xl flex-row items-center px-[18px]">
        <Ionicons name="location-outline" size={22} color="#888"/>
        <Text className="ml-[22px] text-[#777] text-[16px]">Shore Dr, Chicago 0062 USA</Text>
      </Pressable>
    </View>
  )
}

export default LocationField