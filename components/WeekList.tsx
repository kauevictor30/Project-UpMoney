import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { Check } from 'lucide-react-native';
import { Week } from '../types';
import clsx from 'clsx';
import '../global.css';

interface WeekListProps {
    weeks: Week[];
    onToggle: (id: number) => void;
}

export default function WeekList({ weeks, onToggle }: WeekListProps) {
    const sortedWeeks = React.useMemo(() => {
        return [...weeks].sort((a, b) => {
            if (a.isCompleted === b.isCompleted) return a.id - b.id;
            return a.isCompleted ? 1 : -1;
        });
    }, [weeks]);

    const renderItem = ({ item }: { item: Week }) => (
        <Pressable
            onPress={() => onToggle(item.id)}
            className={clsx(
                "flex-row items-center justify-between p-4 mb-3 rounded-2xl border transition-all active:scale-95",
                item.isCompleted
                    ? "bg-surface/50 border-transparent opacity-60"
                    : "bg-surface border-surface"
            )}
        >
            <View className="flex-row items-center gap-4">
                <View
                    className={clsx(
                        "w-12 h-12 rounded-full items-center justify-center",
                        item.isCompleted ? "bg-primary/20" : "bg-slate-800"
                    )}
                >
                    <Text className={clsx("text-lg font-bold", item.isCompleted ? "text-primary" : "text-slate-400")}>
                        {item.id}
                    </Text>
                </View>

                <View>
                    <Text className={clsx("text-base font-semibold", item.isCompleted ? "text-slate-400 line-through" : "text-white")}>
                        Week {item.id}
                    </Text>
                    <Text className="text-slate-400 text-sm">
                        Save <Text className="text-primary font-bold">R$ {item.value},00</Text>
                    </Text>
                </View>
            </View>

            <View
                className={clsx(
                    "w-8 h-8 rounded-full items-center justify-center border-2",
                    item.isCompleted ? "bg-primary border-primary" : "border-slate-600"
                )}
            >
                {item.isCompleted && <Check size={16} color="white" strokeWidth={3} />}
            </View>
        </Pressable>
    );

    return (
        <FlatList
            data={sortedWeeks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerClassName="pb-10 px-4"
            showsVerticalScrollIndicator={false}
        />
    );
}
