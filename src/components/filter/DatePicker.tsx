import { View, Text, Modal } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import TimeInput from '../date-picker/TimeInput';
import CalendarHeader from '../date-picker/CalendarHeader';
import WorkDays from '../date-picker/WorkDays';
import CalendarGrid from '../date-picker/CalendarGrid';
import BottomButtons from '../date-picker/BottomButtons';


const DatePicker = () => {
  const router = useRouter()
  const [visible, setVisible] = useState(false)
  const [month, setMonth] = useState(0)
  const [year] = useState(2022)
  const [selectedStart, setSelectedStart] = useState(19)
  const [selectedEnd, setSelectedEnd] = useState(22)

  function onClose() {
    setVisible(false)
    router.back()
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Modal transparent visible={visible} animationType="fade">
        <View className="flex-1 bg-[rgba(0,0,0,.45)] justify-center px-[18px]">
          <View className="bg-[#FFF] rounded-lg p-[22px]">
            <Text className="text-[22px] font-semibold mb-[22px]">Time</Text>
            <View className="flex-row justify-between mb-[30px]">
              <TimeInput time="10:30" period="am" active />
              <TimeInput time="05:30" period="pm" />
            </View>

            <CalendarHeader
              month={month}
              year={year}
              onPrev={() => setMonth((m) => Math.max(0, m - 1))}
              onNext={() => setMonth((m) => Math.min(11, m + 1))}
            />

            <WorkDays />

            <CalendarGrid
              month={month}
              year={year}
              start={selectedStart}
              end={selectedEnd}
              onSelect={(day) => {
                if (day < selectedStart) setSelectedStart(day)
                else setSelectedEnd(day)
              }}
            />

            <BottomButtons onCancel={onClose} onDone={onClose} />

          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

export default DatePicker