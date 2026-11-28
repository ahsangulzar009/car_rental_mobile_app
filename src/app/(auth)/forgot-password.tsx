import { View, Text, TouchableOpacity, TextInput } from 'react-native'
import { useRouter } from "expo-router"
import { useState } from 'react';


const ForgotPasswordScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState("")

  function handleContinue() { }

  return (
    <View className="flex-1 bg-white px-[22px]">
      <View className="flex-1 justify-center">
        <Text className="text-[35px] font-bold text-black text-center mb-[10px]">Reset your password</Text>
        <Text className="text-[14px] text-[#7B7B7B] text-center leading-[20px] mb-[45px] px-10">
          Enter the email address associated with your account and
          we we'll send you a link to reset your password
        </Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#9B9B9B"
          value={email}
          onChangeText={(value) => setEmail(value.trim())}
          className="rounded-xl border border-[#DDDDDD] px-5 focus:border-black"
        />

        <View className="mt-[30px]">
          <TouchableOpacity
            className="bg-[#232B2B] rounded-xl justify-center items-center h-12"
            activeOpacity={0.7} 
            onPress={handleContinue}
          >
            <Text className="text-[#FFF] text-md font-medium">Continue</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="flex items-center mt-[35px]" onPress={() => router.replace("/(auth)/login")}>
          <Text className="text-[15px] text-[#444] font-medium">Return to sign in</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity className="flex items-center pb-[40px]" onPress={() => router.push("/(auth)/register")}>
        <Text className="text-[16px] text-[#444] font-semibold">Create a new account</Text>
      </TouchableOpacity>

    </View>
  )
}

export default ForgotPasswordScreen