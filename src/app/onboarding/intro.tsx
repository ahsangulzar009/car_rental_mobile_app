import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const IntroScreen = () => {
  const router = useRouter()

  return (
    <View className='flex-1'>
      <Image
        source={require("@/assets/images/background/car-bg-2.png")}
        contentFit='cover'
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={[
          "rgba(0,0,0,0.65)",
          "rgba(0,0,0,0.40)",
          "rgba(0,0,0,0.55)",
        ]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView className='flex-1 justify-between px-[22px] pt-[20px] pb-[30px]'>
        <Image
          source={require("@/assets/images/logos/logo.png")}
          className='rounded-full mt-[15px]'
          style={{width: 72, height: 72}}
        />

        <View className='flex-1 justify-center'>
          <Text className='text-[#fff] text-[54px] font-semibold leading-[60px]'>Let's Start {"\n"} A New Experience {"\n"} With Car rental.</Text>
        </View>

        <View>
          <Text className='text-[#F5F5F5] text-[19px] leading-[30px] mb-[30px]'>
            Discover your next adventure with Qent.
            we're  here to provide you with a seamless
            car rental experience. Let's get started
            on your journey.
          </Text>
          <View className='flex-row items-center justify-center mb-[28px]'>
            <View className='size-[10px] border rounded-md bg-[#E5E5E5] mx-[3px]' />
            <View className='w-[28px] h-[12px] rounded-lg bg-[#BFC5CC] mx-[3px] ' />
          </View>

          <View className="mt-[30px]">
            <TouchableOpacity
              className="bg-[#232B2B] rounded-xl justify-center items-center h-12"
              activeOpacity={0.7}
              onPress={() => router.replace("/(auth)/login")}
            >
              <Text className="text-[#FFF] text-lg font-medium">Get Started</Text>
            </TouchableOpacity>
          </View>
        </View>

      </SafeAreaView>

    </View>
  )
}

export default IntroScreen