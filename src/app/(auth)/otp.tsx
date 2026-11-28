import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { type ComponentRef, useRef, useState } from 'react'
import { useRouter } from 'expo-router';

const OTP_LENGTH = 4
type TextInputInstance = ComponentRef<typeof TextInput>

const OtpScreen = () => {
  const [otp, setOtp] = useState(["", "", "", ""])
  const inputRefs = useRef<(TextInputInstance | null)[]>([]);
  const router  = useRouter()

  function handleOtpChange(value: string, index: number) {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp]
    newOtp[index] = value;
    setOtp(newOtp)

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function handleKeyPress(key: string, index: number) {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  return (
    <View className="flex-1">
      <View className="px-[22px] mt-[10px]">
        <Text className="text-[38px] font-bold text-[#1F1F1F] text-center mt-[70px]">Enter verification code</Text>
        <Text className="text-[16px] text-[#8E8E8E] text-center mt-[16px] mb-[40px] leading-[24px]">We have sent a code to your email</Text>

        <View className="flex-row justify-between mb-[30px]">
          {
            otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => { inputRefs.current[index] = ref }}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="number-pad"
                maxLength={1}
                className={`size-[68px] border rounded-[14px] text-center text-[28px] font-semibold text-[#111111] bg-[#FFFFFF] `}
              />
            ))
          }
        </View>

        <View className="mt-[30px]">
          <TouchableOpacity
            className="bg-[#232B2B] rounded-xl justify-center items-center h-12"
            activeOpacity={0.7}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text className="text-[#FFF] text-md font-medium">Continue</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-[28px] flex-row items-center justify-center">
          <Text className="text-[16px] text-[#8C8C8C]">Didn't receive the OTP? </Text>
          <TouchableOpacity activeOpacity={0.7} hitSlop={8}>
            <Text className="text-[16px] text-[#2B2B2B] font-semibold">Resend</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default OtpScreen