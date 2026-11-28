import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native'


const RegisterScreen = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [country, setCountry] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()


  return (
    <View className="flex-1 bg-white px-[22px] mt-5">

      <Text className="text-[35px] font-bold text-black text-center mb-[20px]">Sign Up</Text>

      <TextInput
        placeholder="Full Name"
        placeholderTextColor="#9B9B9B"
        value={name}
        onChangeText={(value) => setName(value.trim())}
        className="rounded-xl border border-[#DDDDDD] px-5 focus:border-black"
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="#9B9B9B"
        value={email}
        onChangeText={(value) => setEmail(value.trim())}
        className="rounded-xl border border-[#DDDDDD] mt-3 px-5 focus:border-black"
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

      <TextInput
        placeholder="Country"
        placeholderTextColor="#9B9B9B"
        value={country}
        onChangeText={(value) => setCountry(value.trim())}
        className="rounded-xl border border-[#DDDDDD] mt-3 px-5 focus:border-black"
      />

      <View className="mt-[30px]">
          <TouchableOpacity
            className="bg-[#232B2B] rounded-xl justify-center items-center h-12"
            activeOpacity={0.7} 
            onPress={()=>router.replace("/(tabs)")}
          >
            <Text className="text-[#FFF] text-md font-medium">Sign Up</Text>
          </TouchableOpacity>
        </View>

      <View className="mt-[15px] flex-row items-center justify-center">
        <Text className="text-[16px] text-[#8C8C8C]">Already have an account? </Text>
        <TouchableOpacity activeOpacity={0.7} hitSlop={8} onPress={() => router.replace("/(auth)/login")}>
          <Text className="text-[16px] text-[#2B2B2B] font-semibold">Login</Text>
        </TouchableOpacity>
      </View>

    </View>
  )
}

export default RegisterScreen