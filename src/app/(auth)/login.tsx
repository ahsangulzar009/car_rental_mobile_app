import { View, Text, TouchableOpacity, TextInput } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router';
import { rem } from 'nativewind';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Checkbox } from 'expo-checkbox';

const LoginScreen = () => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)


  return (
    <View className="flex-1 bg-white px-[22px]">

      <View className="mt-[45px] mb-[35px]">
        <Text className="text-5xl font-semibold text-black leading-[50px]">Welcome Back</Text>
        <Text className="text-4xl font-semibold text-black leading-[35px]">Ready to hit the road</Text>
      </View>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#9B9B9B"
        value={email}
        onChangeText={(value) => setEmail(value.trim())}
        className="rounded-xl border border-[#DDDDDD] px-5 focus:border-black"
      />

      <View className="flex-row items-center rounded-xl border px-4 mt-3 justify-between">
        <TextInput
          secureTextEntry={!showPassword}
          placeholder="Password"
          placeholderTextColor="#9B9B9B"
          value={password}
          onChangeText={(value) => setPassword(value.trim())}
          autoComplete="password"
          textContentType="password"
          autoCapitalize="none"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} hitSlop={8}>
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#9B9B9B"
          />
        </TouchableOpacity>
      </View>

      <View className="flex-row justify-between items-center mt-5">
        <View className="flex-row items-center">
          <Checkbox
            value={remember}
            onValueChange={() => setRemember(!remember)}
            color={remember ? "#232B2B" : undefined}
          />
          <Text className="ml-2 text-gray-500 text-[16px]">Remember Me</Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/(auth)/forgot-password")}>
          <Text>Forgot Password</Text>
        </TouchableOpacity>
      </View>

      {/* <PrimaryButton
        title="Login"
        onPress={()=>router.replace("/(tabs)")}

      /> */}

      <View className="mt-[30px]">
        <TouchableOpacity
          className="bg-[#232B2B] rounded-xl justify-center items-center h-12"
          activeOpacity={0.7}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text className="text-[#FFF] text-lg font-medium">Login</Text>
        </TouchableOpacity>
      </View>


      <View className="mt-[15px] flex-row items-center justify-center">
        <Text className="text-[16px] text-[#8C8C8C]">Don't have an account? </Text>
        <TouchableOpacity activeOpacity={0.7} hitSlop={8} onPress={() => router.replace("/(auth)/register")}>
          <Text className="text-[16px] text-[#2B2B2B] font-semibold">Sign Up</Text>
        </TouchableOpacity>
      </View>


    </View>
  )
}

export default LoginScreen