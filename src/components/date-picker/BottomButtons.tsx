import { View, Text, Pressable } from 'react-native'
import React from 'react'

interface Props{
  onCancel: ()=>void
  onDone: ()=>void
}

const BottomButtons = ({onCancel, onDone}: Props) => {
  return (
    <View className="flex-row justify-between mt-[30px]">
      <Pressable
        className="w-[110px] h-[48x] rounded-md border-[1px] justify-center items-center"
        onPress={onCancel}
      >
        <Text className="font-medium">Cancel</Text>
      </Pressable>

      <Pressable
        className="w-[110px] h-[48x] rounded-md justify-center items-center bg-[#23292B]"
        onPress={onDone}
      >
        <Text className="text-[#FFF] font-semibold">Done</Text>
      </Pressable>
    </View>
  )
}

export default BottomButtons