import { View, Text } from 'react-native'
import { Ionicons } from '@react-native-vector-icons/ionicons';

const SuccessBadge = () => {
  return (
    <View className="items-center mt-[35px] mb-[35px]">
      <View className="size-[80px] rounded-full bg-[#2ECC71] justify-center items-center mb-[24px]">
        <Ionicons name="checkmark" size={40} color="#FFF" className="font-bold"/>
      </View>

      <Text className="text-[30px] font-semibold text-[#111]">Payment successfull</Text>

      <Text className="mt-[12px] text-[#777] text-[17px] text-center leading-[26px] px-[20px]">Your car rent booking has been successfull</Text>
    </View>
  )
}

export default SuccessBadge