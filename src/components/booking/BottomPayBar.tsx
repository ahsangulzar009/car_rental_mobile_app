import { useRouter } from 'expo-router';
import React from 'react'
import { Pressable, Text } from 'react-native';

const BottomPayBar = () => {
  const router = useRouter()

  return (
    <Pressable
      style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
      onPress={() => router.push("/")}
      className=" h-14 mx-2 mb-8 rounded-xl bg-[#202629] flex-row justify-center items-center"
    >
      <Text className="text-[#FFF] text-md font-semibold mr-7">$1400</Text>
      <Text className="text-[#FFF] text-sm font-semibold">Pay Now</Text>
    </Pressable>
  )
}

export default BottomPayBar