import { View, Text } from 'react-native'
import React from 'react'
import { getCalendarDays } from '@/utils/calendar';
import DayCell from './DayCell';

interface Props {
  month: number;
  year: number;
  start: number;
  end: number;
  onSelect: (day: number) => void
}

const CalendarGrid = (
  { month, year, start, end, onSelect }: Props
) => {
  const days = getCalendarDays(month, year)

  return (
    <View className="flex-row flex-wrap">
      {
        days.map((day, idx) => {
          if (day === 0) {
            return (
              <View key={idx} className="w-[14.285%] h-[48px] " />
            )
          }

          return (
            <DayCell
              key={idx}
              day={day}
              selected={day === start || day === end}
              inRange={
                day > start && day < end
              }
              onPress={onSelect}
            />
          )
        })
      }


    </View>
  )
}

export default CalendarGrid