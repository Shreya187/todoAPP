import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useTasks } from "../context/TaskContext";

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const { tasks, addTask, toggleTask } = useTasks();

  const handleAdd = () => {
    if (!task.trim()) return;
    addTask(task);
    setTask("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AutoDo Dashboard</Text>

      {/* Add Task */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter new task..."
          value={task}
          onChangeText={setTask}
          style={styles.input}
        />
        <TouchableOpacity onPress={handleAdd} style={styles.addButton}>
          <Text style={styles.addButtonText}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.taskItem,
              item.completed && { backgroundColor: "#d4edda" },
            ]}
            onPress={() => toggleTask(item.id)}
          >
            <Text
              style={[
                styles.taskText,
                item.completed && { textDecorationLine: "line-through", color: "#777" },
              ]}
            >
              {item.text}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginVertical: 10 },
  inputContainer: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: "#4CAF50",
    width: 45,
    height: 45,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: { color: "#fff", fontSize: 26, fontWeight: "bold" },
  taskItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  taskText: { fontSize: 16 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 20 },
});
