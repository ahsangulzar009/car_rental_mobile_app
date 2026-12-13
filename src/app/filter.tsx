import CapacityChip from "@/components/filter/CapacityChip";
import ColorItem from "@/components/filter/ColorItem";
import FilterChip from "@/components/filter/FilterChip";
import FuelChip from "@/components/filter/FuelChip";
import PriceHistogram from "@/components/filter/PriceHistogram";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FilterScreen() {
  const [carType, setCarType] = useState("All Cars");
  const [time, setTime] = useState("Day");
  const [capacity, setCapacity] = useState("4");
  const [fuel, setFuel] = useState("Electric");
  const [color, setColor] = useState("Blue");
  const router = useRouter();

  const clearAll = () => {
    setCarType("All Cars");
    setTime("Day");
    setCapacity("4");
    setFuel("Electric");
    setColor("Blue");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="h-16 flex-row items-center justify-between border-b border-[#EEF0F2] px-5">
        <Pressable hitSlop={10} className="active:opacity-60" onPress={() => router.back()}>
          <Ionicons name="close" size={26} color="#202629" />
        </Pressable>
        <Text className="text-[20px] font-bold text-[#202629]">Filters</Text>
        <View className="w-[26px]" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pt-6 pb-8"
      >
        <Text className="mb-4 text-[20px] font-bold text-[#202629]">Type of Cars</Text>
        <View className="flex-row justify-between">
          {["All Cars", "Regular Cars", "Luxury Cars"].map((item) => (
            <FilterChip
              key={item}
              title={item}
              selected={carType === item}
              onPress={() => setCarType(item)}
            />
          ))}
        </View>

        <View className="my-6 h-[1px] bg-[#EEF0F2]" />

        <Text className="mb-4 text-[20px] font-bold text-[#202629]">Price Range</Text>
        <PriceHistogram />

        <View className="mt-5 flex-row gap-4">
          {[
            { label: "Minimum", value: "$10" },
            { label: "Maximum", value: "$230+" },
          ].map((item) => (
            <View key={item.label} className="flex-1">
              <Text className="mb-2 text-[14px] text-[#8A9096]">{item.label}</Text>
              <View className="items-center rounded-xl border border-[#E6E8EB] py-3">
                <Text className="text-[16px] font-semibold text-[#202629]">{item.value}</Text>
              </View>
            </View>
          ))}
        </View>

        <View className="my-6 h-[1px] bg-[#EEF0F2]" />

        <Text className="mb-4 text-[20px] font-bold text-[#202629]">Rental Time</Text>
        <View className="flex-row justify-between">
          {["Hour", "Day", "Weekly", "Monthly"].map((item) => (
            <FilterChip
              key={item}
              title={item}
              selected={time === item}
              onPress={() => setTime(item)}
            />
          ))}
        </View>

        <View className="mt-6 flex-row items-center justify-between">
          <Text className="text-[16px] font-semibold text-[#202629]">Pick up and Drop Date</Text>
          <Pressable
            className="flex-row items-center active:opacity-60"
            onPress={() => router.push("/")}
          >
            <Ionicons name="calendar-outline" size={18} color="#8A9096" />
            <Text className="mx-1.5 text-[14px] text-[#6B7278]">05 Jun, 2024</Text>
            <Ionicons name="chevron-down" size={16} color="#202629" />
          </Pressable>
        </View>

        <Text className="mt-6 mb-3 text-[16px] font-semibold text-[#202629]">Car Location</Text>
        <View className="h-14 flex-row items-center rounded-xl border border-[#E6E8EB] px-4">
          <Ionicons name="location-outline" size={18} color="#8A9096" />
          <Text numberOfLines={1} className="ml-2 flex-1 text-[15px] text-[#6B7278]">
            Shore Dr, Chicago 0062 USA
          </Text>
        </View>

        <View className="my-6 h-[1px] bg-[#EEF0F2]" />

        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-[20px] font-bold text-[#202629]">Colors</Text>
          <Text className="text-[15px] font-semibold text-[#0A84FF]">See All</Text>
        </View>
        <View className="flex-row justify-between">
          {[
            { label: "White", color: "#fff" },
            { label: "Gray", color: "#D9D9D9" },
            { label: "Blue", color: "#1E4DFF" },
            { label: "Black", color: "#000" },
          ].map((item) => (
            <ColorItem
              key={item.label}
              color={item.color}
              label={item.label}
              selected={color === item.label}
              onPress={() => setColor(item.label)}
            />
          ))}
        </View>

        <View className="my-6 h-[1px] bg-[#EEF0F2]" />

        <Text className="mb-4 text-[20px] font-bold text-[#202629]">Seating Capacity</Text>
        <View className="flex-row justify-between">
          {["2", "4", "6", "8"].map((item) => (
            <CapacityChip
              key={item}
              title={item}
              selected={capacity === item}
              onPress={() => setCapacity(item)}
            />
          ))}
        </View>

        <Text className="mt-6 mb-4 text-[20px] font-bold text-[#202629]">Fuel Type</Text>
        <View className="flex-row justify-between">
          {["Electric", "Petrol", "Diesel", "Hybrid"].map((item) => (
            <FuelChip
              key={item}
              title={item}
              selected={fuel === item}
              onPress={() => setFuel(item)}
            />
          ))}
        </View>
      </ScrollView>

      <View className="flex-row items-center justify-between border-t border-[#EEF0F2] bg-white px-5 pt-3 pb-4">
        <Pressable hitSlop={10} className="active:opacity-60" onPress={clearAll}>
          <Text className="text-[16px] font-semibold text-[#202629]">Clear All</Text>
        </Pressable>
        <Pressable
          className="h-14 items-center justify-center rounded-2xl bg-[#202629] px-7 active:opacity-85"
          onPress={() => router.back()}
        >
          <Text className="text-[17px] font-semibold text-white">Show 100+ Cars</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}