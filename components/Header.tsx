import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Wallet } from 'lucide-react-native';
import '../global.css';

interface HeaderProps {
    totalSaved: number;
    progress: number;
}

const getMotivationalMessage = (progress: number) => {
    if (progress === 100) return "🎉 Challenge Completed!";
    if (progress >= 75) return "🚀 Almost there! Stay focused.";
    if (progress >= 50) return "🌟 Halfway there! Amazing job.";
    if (progress >= 25) return "🔥 Quarter done! Doing great.";
    if (progress > 0) return "🌱 Good start! Keep going.";
    return "🎯 Start your journey!";
};

export default function Header({ totalSaved, progress }: HeaderProps) {
    const message = getMotivationalMessage(progress);

    return (
        <View className="mb-6 px-4 pt-12">
            <View className="flex-row items-center justify-between mb-6">
                <View>
                    <Text className="text-3xl font-bold text-white tracking-tighter">
                        Up<Text className="text-primary">Money</Text>
                    </Text>
                    <Text className="text-slate-400 text-xs font-medium uppercase tracking-widest mt-1">
                        52 Weeks Challenge
                    </Text>
                </View>
                <View className="bg-surface p-2 rounded-full">
                    <Wallet size={24} color="#10B981" />
                </View>
            </View>

            <LinearGradient
                colors={['#10B981', '#059669']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="rounded-3xl p-6 shadow-lg shadow-emerald-900/20"
            >
                <Text className="text-emerald-50 text-sm font-medium mb-1 opacity-80 uppercase tracking-widest">
                    Total Saved
                </Text>
                <Text className="text-white text-4xl font-bold mb-4">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalSaved)}
                </Text>

                <View className="flex-row justify-between items-center mb-2">
                    <Text className="text-white/80 text-xs font-medium">{message}</Text>
                    <Text className="text-white/80 text-xs font-medium">{progress.toFixed(0)}%</Text>
                </View>

                <View className="h-2 bg-black/20 rounded-full overflow-hidden">
                    <View
                        className="h-full bg-white rounded-full"
                        style={{ width: `${progress}%` }}
                    />
                </View>
            </LinearGradient>
        </View>
    );
}
