import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import './global.css';

import Header from './components/Header';
import WeekList from './components/WeekList';
import { useSavings } from './hooks/useSavings';

export default function App() {
  const { weeks, toggleWeek, totalSaved, progress, isLoading } = useSavings();

  if (isLoading) {
    return (
      <View className="flex-1 bg-background items-center justify-center">
        <ActivityIndicator size="large" color="#10B981" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-background" edges={['top', 'left', 'right']}>
        <StatusBar style="light" />
        <Header totalSaved={totalSaved} progress={progress} />
        <View className="flex-1 bg-background">
          <WeekList weeks={weeks} onToggle={toggleWeek} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
