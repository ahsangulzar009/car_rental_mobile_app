import {Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import ConfirmationHeader from '@/components/confirmation/ConfirmationHeader';
import ReceiptButton from '@/components/confirmation/ReceiptButton';
import TransactionCard from '@/components/confirmation/TransactionCard';
import BookingInfoCard from '@/components/confirmation/BookingInfoCard';
import SuccessBadge from '@/components/confirmation/SuccessBadge';

const Confirmation = () => {
  const router = useRouter()
  return (
    <SafeAreaView className="flex-1 bg-[#FFF]">
      <ConfirmationHeader/>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-[16px] pt-[15px] pb-[20px]"
      >
        <SuccessBadge/>

        <BookingInfoCard/>
        <TransactionCard/>

        <ReceiptButton icon="download-outline" title="Download Receipt"/>
        <ReceiptButton icon="share-social-outline" title="Share Your Receipt" outlined/>
      </ScrollView>

      <Pressable
        className="h-14 mx-2 mb-8 rounded-full bg-[#202629] flex-row justify-center items-center"
        onPress={()=>router.replace('/(tabs)')}
        style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
      >
        <Text className="text-[#FFF] text-md font-semibold">Back To Home</Text>
      </Pressable>
    </SafeAreaView>
  )
}

export default Confirmation