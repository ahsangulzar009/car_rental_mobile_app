import { Ionicons } from '@react-native-vector-icons/ionicons';

import { Pressable, Text, View } from 'react-native';

const DateRangeCard = () => {
  return (
    <View className="py-5 rounded-3xl border-[1px] border-[#E6E6E6] flex-row mt-[22px] overflow-hidden mb-[10px]">
      <Pressable className="flex-1 justify-center px-[18px]">
        <Text className="text-[15px] font-medium mb-[8px]">Pick up date</Text>

        <View className="flex-row items-center">
          <Ionicons name="calendar" size={17} color="#888" />
          <Text className="text-[#888] ml-[8px] text-[14px]">19 / January /2024</Text>
        </View>
      </Pressable>

      <View className="w-[1px] bg-[#E6E6E6]" />

      <Pressable className="flex-1 justify-center px-[18px]">
        <Text className="text-[15px] font-medium mb-[8px]">Return Date</Text>

        <View className="flex-row items-center">
          <Ionicons name="calendar" size={17} color="#888" />
          <Text className="text-[#888] ml-[8px] text-[14px]">22 / January /2024</Text>
        </View>
      </Pressable>

    </View>
  )
}

export default DateRangeCard