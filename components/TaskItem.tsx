import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useState } from 'react';
import { Task } from '../types/Task';

type TaskItemProps = {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newTitle: string) => void;
};

const categoryColors = {
    Trabalho: '#ff9500',
    Pessoal: '#34c759',
    Estudos: '#5856d6'
};

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedText, setEditedText] = useState(task.title);

    const handleSave = () => {
        if (editedText.trim() !== "") {
            onEdit(task.id, editedText);
            setIsEditing(false);
        }
    };

    return (
        <View style={[styles.container, { borderLeftColor: categoryColors[task.category], borderLeftWidth: 5 }]}>
            {isEditing ? (
                <View style={styles.content}>
                    <TextInput 
                        style={styles.input}
                        value={editedText}
                        onChangeText={setEditedText}
                        autoFocus
                        onBlur={handleSave}
                        onSubmitEditing={handleSave}
                    />
                </View>
            ) : (
                <>
                    <TouchableOpacity style={styles.content} onPress={() => onToggle(task.id)}>
                        <View style={[styles.checkbox, task.completed && styles.checkboxCompleted]} />
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.title, task.completed && styles.titleCompleted]}>
                                {task.title}
                            </Text>
                            <Text style={styles.categoryLabel}>{task.category}</Text>
                        </View>
                    </TouchableOpacity>

                    <View style={styles.buttonGroup}>
                        <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.actionButton}>
                            <Text style={{ fontSize: 18 }}>✏️</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => onDelete(task.id)}>
                            <Text style={{ fontSize: 18 }}>🗑️</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 8, elevation: 2 },
    content: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    input: { flex: 1, fontSize: 16, borderBottomWidth: 1, borderBottomColor: '#007AFF' },
    checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#007AFF', marginRight: 12 },
    checkboxCompleted: { backgroundColor: '#007AFF' },
    title: { fontSize: 16, color: '#333' },
    titleCompleted: { textDecorationLine: 'line-through', color: '#999' },
    categoryLabel: { fontSize: 12, color: '#999', marginTop: 2 },
    buttonGroup: { flexDirection: 'row', alignItems: 'center' },
    actionButton: { marginRight: 15 }
});