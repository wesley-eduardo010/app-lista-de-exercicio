import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useState } from 'react';

type TaskInputProps = {
    onAddTask: (title: string, category: 'Trabalho' | 'Pessoal' | 'Estudos') => void;
};

export default function TaskInput({ onAddTask }: TaskInputProps) {
    const [text, setText] = useState('');
    const [category, setCategory] = useState<'Trabalho' | 'Pessoal' | 'Estudos'>('Pessoal');

    const handleAdd = () => {
        if (text.trim()) {
            onAddTask(text, category);
            setText('');
        }
    };

    return (
        <View style={styles.container}>
            <TextInput 
                style={styles.input} 
                placeholder="Nova tarefa..." 
                value={text} 
                onChangeText={setText} 
            />
            <View style={styles.categoryRow}>
                {(['Trabalho', 'Pessoal', 'Estudos'] as const).map((cat) => (
                    <TouchableOpacity 
                        key={cat} 
                        onPress={() => setCategory(cat)}
                        style={[styles.catBtn, category === cat && styles.catBtnActive]}
                    >
                        <Text style={category === cat ? styles.catTextActive : styles.catText}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                <Text style={styles.addText}>Adicionar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginBottom: 20 },
    input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, fontSize: 16, elevation: 1 },
    categoryRow: { flexDirection: 'row', gap: 10, marginVertical: 10 },
    catBtn: { padding: 8, borderRadius: 20, backgroundColor: '#eee', flex: 1, alignItems: 'center' },
    catBtnActive: { backgroundColor: '#007AFF' },
    catText: { color: '#666', fontWeight: '500' },
    catTextActive: { color: '#fff', fontWeight: '600' },
    addButton: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center' },
    addText: { color: '#fff', fontWeight: 'bold' }
});