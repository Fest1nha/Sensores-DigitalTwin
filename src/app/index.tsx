// src/app/sensores/index.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { apiGet } from "../services/api";

type Reading = {
  id: number;
  sensorId: string;
  sensorValue: number;
  timestamp: string;
  status: string;
};

export default function SensoresScreen() {
  const [sensores, setSensores] = useState<Reading[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchSensores();
  }, []);

  const fetchSensores = async () => {
    try {
      setLoading(true);
      const res = await apiGet<Reading[]>("/readings");
      const data = res.data ?? [];

      // Agrupar por sensorId e pegar a última leitura por sensor (por timestamp)
      const grouped = data.reduce<Record<string, Reading[]>>((acc, r) => {
        (acc[r.sensorId] ||= []).push(r);
        return acc;
      }, {});

      const latest = Object.values(grouped).map(
        (arr) =>
          arr.sort(
            (a, b) =>
              new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          )[0]
      );

      setSensores(latest);
    } catch (err) {
      console.error("Erro ao buscar sensores:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={sensores}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/sensores/${item.sensorId}`)}
          >
            <Text style={styles.title}>{item.sensorId}</Text>
            <Text>Valor: {item.sensorValue}</Text>
            <Text>Status: {item.status}</Text>
            <Text>{new Date(item.timestamp).toLocaleString()}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  card: { padding: 16, borderRadius: 8, backgroundColor: "#f7f7f7" },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 6 },
});
