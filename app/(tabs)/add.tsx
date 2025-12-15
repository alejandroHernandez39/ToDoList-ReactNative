import React, { useState } from "react";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { StyleSheet, TextInput, Button, Alert } from "react-native";
import { TaskContext } from "@/context/TaskContext";
import { Task, TaskType } from "@/models/Task";

export default function AddTaskScreen() {
    const { addTask } = React.useContext(TaskContext);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState<TaskType>('trabajo');
   
    const handleAddTask = () => {
        if (title.trim() === "") {
            Alert.alert("Error", "Task title cannot be empty");
            return;
        }
        const newTask: Task = {
            id: Date.now().toString(),
            title,
            description,
            type,
            completed: false,
        };
        addTask(newTask);
        setTitle("");
        setDescription("");
        Alert.alert("Success", "Task added successfully");
    }
    return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>
        Add New Task
        </ThemedText>
        <TextInput
            style={styles.input}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
        />
        <TextInput
            style={styles.input}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
        />
        <TextInput
            style={styles.input}
            placeholder="Type (trabajo, personal, otros)"
            value={type}
            onChangeText={(text) => setType(text as TaskType)}
        />
        <Button title="Add Task" onPress={handleAddTask} />
    </ThemedView>
  );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        marginBottom: 20,
    },
    input: {
        height: 40,
        borderColor: "#ccc",
        borderWidth: 1,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
});

