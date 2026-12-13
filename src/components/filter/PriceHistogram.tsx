import { View } from 'react-native'


const BARS = [
  12, 18, 10, 14, 20, 16, 22, 28, 24, 30,
  42, 50, 38, 32, 45, 55, 48, 60, 72, 64,
  56, 50, 44, 40, 34, 30, 26, 22, 18, 14
]

export default function PriceHistogram() {
  return (
    <View className="mb-4">
      <View className="h-[80px] flex-row items-end gap-[3px]">
        {BARS.map((bar, i) => (
          <View
            key={i}
            className="flex-1 rounded-t-sm bg-[#D9DDE1]"
            style={{ height: bar }}
          />
        ))}
      </View>

      <View className="h-[2px] bg-[#202629]" />

      <View className="absolute -bottom-[13px] left-0 size-[28px] rounded-full border-2 border-[#202629] bg-white" />
      <View className="absolute -bottom-[13px] right-0 size-[28px] rounded-full border-2 border-[#202629] bg-white" />
    </View>
  )
}