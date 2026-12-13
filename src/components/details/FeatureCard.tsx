import { View, Text } from 'react-native'
import { ComponentProps } from 'react'
import { Ionicons } from '@react-native-vector-icons/ionicons'

export interface Props {
  item: {
    id: string
    icon: ComponentProps<typeof Ionicons>['name']
    title: string
    value: string
  }
}

export default function FeatureCard({ item }: Props) {
  return (
    <View className="max-w-[31.5%] flex-1 items-center rounded-2xl border border-[#EEF0F2] bg-[#F7F8F9] px-2 py-4">
      <View className="mb-3 size-[44px] items-center justify-center rounded-full bg-white">
        <Ionicons name={item.icon} size={22} color="#202629" />
      </View>

      <Text numberOfLines={1} className="text-[12px] text-[#8A9096]">
        {item.title}
      </Text>
      <Text numberOfLines={1} className="mt-1 text-[16px] font-semibold text-[#202629]">
        {item.value}
      </Text>
    </View>
  )
}