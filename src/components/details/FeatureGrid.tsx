import { FlatList } from 'react-native'
import React from 'react'
import { detailsData } from '@/utils/detailsData'
import FeatureCard from './FeatureCard'

export default function FeatureGrid() {
  return (
    <FlatList
      data={detailsData.features}
      numColumns={3}
      scrollEnabled={false}
      keyExtractor={(item) => item.id}
      columnWrapperClassName="gap-[10px]"
      contentContainerClassName="gap-[10px]"
      renderItem={({ item }) => <FeatureCard item={item} />}
    />
  )
}