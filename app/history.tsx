// app/history.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import type { RunRecord } from "../types/run";

export default function HistoryScreen() {
  const [runs, setRuns] = useState<RunRecord[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("runs").then((data) => {
      if (data) {
        const parsed: RunRecord[] = JSON.parse(data);
        setRuns(parsed);
      }
    });
  }, []);

  const renderItem = ({ item }: { item: RunRecord }) => (
    <View style={styles.item}>
      <Text style={styles.date}>
        {new Date(item.date).toLocaleDateString()}
      </Text>
      <Text>{(item.distance / 1000).toFixed(2)} km</Text>
      <Text>
        {Math.floor(item.time / 60)}분 {item.time % 60}초
      </Text>
    </View>
  );

  return (
    <FlatList
      data={runs}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListEmptyComponent={<Text style={styles.empty}>기록이 없습니다.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 16,
    borderBottomColor: "#ddd",
    borderBottomWidth: 1,
  },
  date: { fontWeight: "bold", fontSize: 16 },
  empty: { textAlign: "center", marginTop: 32, color: "#999" },
});
