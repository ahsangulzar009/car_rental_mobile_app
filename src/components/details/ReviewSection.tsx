import { View, Text, FlatList, Pressable } from 'react-native'
import React from 'react'
import ReviewCard from './ReviewCard';

const REVIEWS = [
  {
    id: "1",
    image: { uri: "https://randomuser.me/api/portraits/men/9.jpg" },
    name: "Mr. Jack",
    rating: "5.0",
    review: "The rental car was clean, reliable and the service was quick and efficient.",
  },
  {
    id: "2",
    image: { uri: "https://randomuser.me/api/portraits/women/44.jpg" },
    name: "Sarah Khan",
    rating: "4.8",
    review: "Booking was very easy and the car was in excellent condition. Will rent again.",
  },
  {
    id: "3",
    image: { uri: "https://randomuser.me/api/portraits/men/45.jpg" },
    name: "Ali Raza",
    rating: "4.5",
    review: "Affordable prices and a comfortable ride. Pickup was slightly delayed.",
  },
  {
    id: "4",
    image: { uri: "https://randomuser.me/api/portraits/women/68.jpg" },
    name: "Emily Watson",
    rating: "4.9",
    review: "Friendly owner, smooth drive and great fuel average. Perfect for our family trip.",
  },
  {
    id: "5",
    image: { uri: "https://randomuser.me/api/portraits/men/75.jpg" },
    name: "Mark Henry",
    rating: "4.7",
    review: "The car looked exactly like the photos and the return process was hassle free.",
  },
];

export default function ReviewSection() {
  return (
    <View className="mt-4">
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="text-[20px] font-bold text-[#202629]">Reviews (5)</Text>
        <Pressable hitSlop={10} className="active:opacity-60">
          <Text className="text-[15px] font-semibold text-[#0A84FF]">See All</Text>
        </Pressable>
      </View>

      <FlatList
        horizontal
        data={REVIEWS}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerClassName="gap-3"
        renderItem={({ item }) => <ReviewCard {...item} />}
      />
    </View>
  )
}