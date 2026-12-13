import { View, FlatList, Pressable, useWindowDimensions } from 'react-native'
import { useState } from 'react'
import { Image } from 'expo-image'
import { Ionicons } from '@react-native-vector-icons/ionicons'

interface Props {
  images: any[]
}

export default function ImageSlider({ images }: Props) {
  const { width } = useWindowDimensions()
  const slideWidth = width - 32 // screen ka px-4 (16 + 16)
  const [index, setIndex] = useState(0)

  return (
    <View>
      <View className="overflow-hidden rounded-3xl bg-[#F7F8F9]">
        <FlatList
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={images}
          keyExtractor={(_, i) => String(i)}
          onMomentumScrollEnd={(e) => {
            setIndex(Math.round(e.nativeEvent.contentOffset.x / slideWidth))
          }}
          renderItem={({ item }) => (
            <View
              style={{ width: slideWidth, height: 260 }}
              className="items-center justify-center p-4"
            >
              <Image
                source={item}
                contentFit="contain"
                style={{ width: '100%', height: '100%' }}
              />
            </View>
          )}
        />

        <Pressable className="absolute right-4 top-4 size-[44px] items-center justify-center rounded-full bg-white active:opacity-70">
          <Ionicons name="heart-outline" size={22} color="#202629" />
        </Pressable>
      </View>

      <View className="mt-3 flex-row justify-center gap-2">
        {images.map((_, i) => (
          <View
            key={i}
            className={`h-2 rounded-full ${index === i ? 'w-6 bg-[#202629]' : 'w-2 bg-[#D9DDE1]'}`}
          />
        ))}
      </View>
    </View>
  )
}