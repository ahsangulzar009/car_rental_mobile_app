import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useRouter } from 'expo-router';
import { View, Text, Pressable } from 'react-native';

const ConfirmationHeader = () => {
  const router = useRouter();
  return (
    <View className="h-14 mt-2 flex-row justify-between items-center px-4 border-b border-gray-400">
      <Pressable
        className="size-10 rounded-full border border-[#E6E6E6] justify-center items-center"
        onPress={() => router.back()}
      >
        <Ionicons name="chevron-back" size={24} />
      </Pressable>

      <Text className="text-lg font-semibold">Confirmation Details</Text>

      <Pressable className="size-10 rounded-full border border-[#E6E6E6] justify-center items-center">
        <Ionicons name="ellipsis-horizontal" size={24} />
      </Pressable>
    </View>
  );
};

export default ConfirmationHeader