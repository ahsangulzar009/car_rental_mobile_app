import BookingHeader from '@/components/booking/BookingHeader';
import BottomPayBar from '@/components/booking/BottomPayBar';
import DateSelector from '@/components/booking/DateSelector';
import GenderSelector from '@/components/booking/GenderSelector';
import InputField from '@/components/booking/InputField';
import LocationField from '@/components/booking/LocationField';
import StepIndicator from '@/components/booking/StepIndicator';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BookingScreen = () => {
  const [driver, setDriver] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-[#FFF]">
      <BookingHeader />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="px-[16px] pt-[15px] pb-[20px]"
        >
          <StepIndicator />

          <View className="border-[1px] border-[#E6E6E6] rounded-2xl px-[15px] py-[10px] mb-[12px] flex-row justify-between items-center">
            <View>
              <Text className="text-[18px] font-semibold mb-[5px]">Book with driver</Text>
              <Text className="text-[#888] text-[15px]">Don't have a driver? book with driver.</Text>
            </View>

            <Switch
              value={driver}
              onValueChange={setDriver}
              trackColor={{ false: '#D9D9D9', true: '#202629' }}
            />
          </View>

          <InputField
            icon={<Ionicons name="person-outline" size={22} color="#999" />}
            placeholder="Full Name"
          />
          <InputField
            icon={<Ionicons name="mail-outline" size={22} color="#999" />}
            placeholder="Email Address *"
          />
          <InputField
            icon={<Ionicons name="call-outline" size={20} color="#999" />}
            placeholder="Contact *"
          />

          <GenderSelector />
          <DateSelector />
          <LocationField />
        </ScrollView>

        <BottomPayBar />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default BookingScreen;