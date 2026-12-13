import { View, Text, ScrollView, Pressable } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/details/Header'
import ImageSlider from '@/components/details/ImageSlider'
import { detailsData } from '@/utils/detailsData'
import { Ionicons } from '@react-native-vector-icons/ionicons'
import OwnerCard from '@/components/details/OwnerCard'
import FeatureGrid from '@/components/details/FeatureGrid'
import ReviewSection from '@/components/details/ReviewSection'

export default function DetailsScreen() {
  const router = useRouter()

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pt-2 pb-6"
      >
        <View className="px-4">
          <ImageSlider images={detailsData.images} />
        </View>

        <View className="mt-4 rounded-t-[32px] border-t border-[#EEF0F2] bg-white px-5 pt-6">
          <View className="flex-row items-start justify-between">
            <Text className="flex-1 pr-3 text-[28px] font-bold text-[#202629]">
              Tesla Model S
            </Text>

            <View className="flex-row items-center rounded-full bg-[#FFF6E6] px-3 py-2">
              <Ionicons name="star" size={16} color="#F5A623" />
              <Text className="ml-1 text-[16px] font-bold text-[#202629]">5.0</Text>
            </View>
          </View>

          <Text className="mt-1 text-[14px] text-[#8A9096]">100+ Reviews</Text>

          <Text className="mt-3 text-[16px] leading-6 text-[#6B7278]">
            A car with high specs that are rented at an affordable price.
          </Text>

          <View className="my-6 h-[1px] bg-[#EEF0F2]" />

          <OwnerCard />

          <Text className="mt-4 mb-4 text-[20px] font-bold text-[#202629]">
            Car Features
          </Text>
          <FeatureGrid />

          <ReviewSection />
        </View>
      </ScrollView>

      <View className="border-t border-[#EEF0F2] bg-white px-4 pt-3 pb-6">
        <Pressable
          onPress={() => router.push('/')}
          className="h-14 flex-row items-center justify-center rounded-2xl bg-[#202629] active:opacity-85"
        >
          <Text className="mr-2 text-[18px] font-semibold text-white">Book Now</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  )
}