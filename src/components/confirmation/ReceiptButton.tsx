import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@react-native-vector-icons/ionicons';


interface Props {
  title: string;
  icon: any
  outlined?: boolean
}

const ReceiptButton = ({ title, icon, outlined }: Props) => {
  return (
    <Pressable
      style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
      className={`h-14 rounded-2xl bg-[#F4F4F4] border-[1px] border-[#E5E5E5] justify-center items-center flex-row mb-[18px]  ${outlined && "bg-[#FFF]"}`}
    >
      <Ionicons name={icon} size={24} color="#666"/>
      <Text className="ml-[10px] text-[17px] text-[#666] font-medium">{title}</Text>
    </Pressable>
  )
}

export default ReceiptButton