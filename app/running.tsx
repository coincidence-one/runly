// app/running.tsx
import * as Location from "expo-location";
import { useEffect, useRef } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { useRunStore } from "../stores/runStore";
import type { Coordinate } from "../types/run";
import { calcDistance } from "../utils/distance";

export default function RunningScreen() {
  const { isRunning, startRun, stopRun, addCoordinate, addDistance, addTime } =
    useRunStore();
  const prevCoord = useRef<Coordinate | null>(null);

  useEffect(() => {
    let locationSubscription: Location.LocationSubscription | null = null;

    const startTracking = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("위치 권한이 필요합니다!");
        return;
      }

      locationSubscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 5 },
        (loc) => {
          const coord: Coordinate = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            timestamp: Date.now(),
          };
          addCoordinate(coord);

          if (prevCoord.current) {
            const d = calcDistance(
              prevCoord.current.latitude,
              prevCoord.current.longitude,
              coord.latitude,
              coord.longitude
            );
            addDistance(d);
          }
          prevCoord.current = coord;
        }
      );
    };

    if (isRunning) {
      startTracking();
      const timer = setInterval(() => addTime(1), 1000);
      return () => {
        clearInterval(timer);
        locationSubscription?.remove();
      };
    }
  }, [isRunning]);

  return (
    <View style={styles.container}>
      <Text style={styles.status}>
        {isRunning ? "🏃‍♂️ Running" : "⏸ Stopped"}
      </Text>
      <Button
        title={isRunning ? "정지" : "시작"}
        onPress={isRunning ? stopRun : startRun}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  status: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
});
