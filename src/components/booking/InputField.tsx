import { View, Text, TextInput } from 'react-native'
import React from 'react'


interface Props{
  icon: React.ReactNode
  placeholder: string
}

const InputField = ({icon, placeholder}: Props) => {
  return (
    <View className="h-[48px] border border-1 border-[#E6E6E6] rounded-2xl flex-row items-center px-[18px] mb-[10px]">
      {icon}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={"#999"}
        className="flex-1 ml-[14px] text-[16px]"
      />
    </View>
  )
}

export default InputField