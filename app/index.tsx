import { View, Text, FlatList, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useState, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/Task';
import TaskInput from '../components/TaskInput';
import TaskItem from '../components/TaskItem';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const STORAGE_KEY = '@minhas_tarefas_v1';

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

    useEffect(() => {
        const loadTasks = async () => {
            const saved = await AsyncStorage.getItem(STORAGE_KEY);
            if (saved) setTasks(JSON.parse(saved));
        };
        loadTasks();
    }, []);

    useEffect(() => {
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    const handleAddTask = (title: string, category: 'Trabalho' | 'Pessoal' | 'Estudos') => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        const newTask: Task = { id: Date.now().toString(), title, completed: false, category };
        setTasks([...tasks, newTask]);
    };

    const handleToggleTask = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const handleDeleteTask = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
        setTasks(tasks.filter(t => t.id !== id));
    };

    const handleEditTask = (id: string, newTitle: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, title: newTitle } : t));
    };

    const filteredTasks = useMemo(() => {
        if (filter === 'completed') return tasks.filter(t => t.completed);
        if (filter === 'pending') return tasks.filter(t => !t.completed);
        return tasks;
    }, [tasks, filter]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Minhas Tarefas</Text>
                <Text style={styles.counter}>{tasks.filter(t => t.completed).length} de {tasks.length} concluídas</Text>
            </View>

            <TaskInput onAddTask={handleAddTask} />

            <View style={styles.filterContainer}>
                {(['all', 'pending', 'completed'] as const).map((f) => (
                    <TouchableOpacity 
                        key={f} 
                        onPress={() => {
                            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                            setFilter(f);
                        }}
                        style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
                    >
                        <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                            {f === 'all' ? 'Todas' : f === 'pending' ? 'Pendentes' : 'Feitas'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredTasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TaskItem task={item} onToggle={handleToggleTask} onDelete={handleDeleteTask} onEdit={handleEditTask} />
                )}
                ListEmptyComponent={<Text style={styles.emptyText}>Nenhuma tarefa encontrada. 📝</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
    header: { marginBottom: 20, marginTop: 40 },
    title: { fontSize: 30, fontWeight: 'bold', color: '#333' },
    counter: { fontSize: 16, color: '#666', marginTop: 5 },
    filterContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
    filterBtn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, backgroundColor: '#e0e0e0' },
    filterBtnActive: { backgroundColor: '#007AFF' },
    filterText: { color: '#666', fontWeight: 'bold' },
    filterTextActive: { color: '#fff' },
    emptyText: { textAlign: 'center', marginTop: 50, color: '#999', fontSize: 16 }
});