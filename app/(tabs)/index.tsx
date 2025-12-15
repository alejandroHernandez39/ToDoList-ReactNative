import React from "react";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { StyleSheet } from "react-native";
import { TaskContext } from "@/context/TaskContext";

export default function TabIndexScreeen() {
  const { tasks } = React.useContext(TaskContext);
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Welcome to ToDoList</ThemedText>
      <ThemedText type="defaultSemiBold" style={{ marginTop: 20 }}>
        You have {pendingTasks} pending tasks and {completedTasks} completed tasks.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});