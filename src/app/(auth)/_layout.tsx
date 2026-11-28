import { Text, View } from "react-native";
import { Slot } from "expo-router";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLayout() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center ml-5">
        <Image
          source={require("@/assets/images/logos/logo.png")}
          style={{ width: 48, height: 48, borderRadius: 24 }}
        />

        <Text className="ml-[5px] text-[24px] font-bold">Qent</Text>
      </View>
      
      <Slot />
    </SafeAreaView>
  );
}