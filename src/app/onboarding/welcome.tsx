import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';


const WelcomeScreen = () => {
  const router = useRouter()
  return (
    <View className="flex-1">
      <Image
        source={require("@/assets/images/background/onboarding-bg.png")}
        contentFit="cover"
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
      <SafeAreaView className='flex-1 px-[22px] pt-[20px] pb-[30px]'>
        <Image
          source={require("@/assets/images/logos/logo.png")}
          className='rounded-full mt-[15px]'
          style={{ width: 70, height: 70 }}
        />

        <View className="flex-1 mt-12">
          <Text className="text-[#fff] text-[58px] leading-[64px] font-bold">Welcome to{"\n"}Qent</Text>
        </View>

        <View className="mt-[30px] mb-8">
            <TouchableOpacity
              className="bg-[#232B2B] rounded-3xl justify-center items-center h-16"
              activeOpacity={0.7}
              onPress={() => router.replace("/onboarding/intro")}
            >
              <Text className="text-[#FFF] text-lg font-medium">Get Started</Text>
            </TouchableOpacity>
          </View>

      </SafeAreaView>
    </View>
  )
}

export default WelcomeScreen