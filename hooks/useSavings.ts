import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Week } from '../types';

const STORAGE_KEY = '@upmoney_completed_weeks';

export const useSavings = () => {
    const [weeks, setWeeks] = useState<Week[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize weeks 1-52
    useEffect(() => {
        const initialWeeks: Week[] = Array.from({ length: 52 }, (_, i) => ({
            id: i + 1,
            value: i + 1,
            isCompleted: false,
        }));
        setWeeks(initialWeeks);
        loadData(initialWeeks);
    }, []);

    const loadData = async (initialWeeks: Week[]) => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            if (jsonValue != null) {
                const completedIds: number[] = JSON.parse(jsonValue);
                const updatedWeeks = initialWeeks.map((week) => ({
                    ...week,
                    isCompleted: completedIds.includes(week.id),
                }));
                setWeeks(updatedWeeks);
            }
        } catch (e) {
            console.error('Failed to load data', e);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleWeek = async (id: number) => {
        try {
            const newWeeks = weeks.map((week) =>
                week.id === id ? { ...week, isCompleted: !week.isCompleted } : week
            );
            setWeeks(newWeeks);

            const completedIds = newWeeks
                .filter((w) => w.isCompleted)
                .map((w) => w.id);

            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
        } catch (e) {
            console.error('Failed to save data', e);
        }
    };

    const totalSaved = weeks
        .filter((w) => w.isCompleted)
        .reduce((acc, curr) => acc + curr.value, 0);

    const progress = (weeks.filter((w) => w.isCompleted).length / 52) * 100;

    return { weeks, toggleWeek, totalSaved, progress, isLoading };
};
