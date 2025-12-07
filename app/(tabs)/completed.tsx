import { View, Text, FlatList, StyleSheet } from "react-native";
import { useTasks } from "npx expo start
../context/TaskContext";

export default function Completed() {
  const { tasks } = useTasks();
  const completed = tasks.filter((t) => t.completed);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Completed Tasks ✅</Text>
      <FlatList
        data={completed}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskBox}>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No completed tasks yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  taskBox: { backgroundColor: "#d4edda", padding: 15, borderRadius: 8, marginBottom: 10 },
  text: { fontSize: 16 },
  empty: { textAlign: "center", color: "#888", marginTop: 20 },
});
