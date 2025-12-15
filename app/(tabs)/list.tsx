import React from "react";
import { StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { TaskContext } from "@/context/TaskContext";
import { Task } from "@/models/Task";
import { useNavigation } from "@react-navigation/native";

export default function TaskListScreen() {
  const { tasks, toggleTask } = React.useContext(TaskContext);
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: Task }) => (
    <ThemedView style={styles.taskItem}>
      
      
        <TouchableOpacity
            style={styles.taskInfo}
        >
          <ThemedText
            style={[
              styles.taskTitle,
              item.completed ? styles.completedTask : null,
            ]}
          >
            {item.title}
            </ThemedText>
            <ThemedText style={styles.taskDescription}>
            {item.description}
            </ThemedText>
            <ThemedText style={styles.taskType}>
            Type: {item.type}
            </ThemedText>
        </TouchableOpacity>

      <ThemedText
        style={styles.completeButton}
        onPress={() => toggleTask(item.id)}
      >
        ✓
      </ThemedText>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>
        Lista de Tareas
      </ThemedText>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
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
    taskItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ccc",
        marginBottom: 10,
    },
    taskInfo: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 18,
        fontWeight: "bold",
    },
    taskDescription: {
        fontSize: 14,
        color: "#666",
        marginTop: 5,
    },
    taskType: {
        fontSize: 12,
        color: "#999",
        marginTop: 5,
    },
    completedTask: {
        textDecorationLine: "line-through",
        color: "#999",
    },
    completeButton: {
        fontSize: 24,
        color: "green",
        paddingHorizontal: 10,
    },
});
