import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { apiGet } from "../../services/api";
import { useRouter } from "expo-router";

interface Sensor {
  id: number;
  name: string;
  type: string;
}

export default function SensorList() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchSensors = async () => {
    setLoading(true);
    try {
      const response = await apiGet<Sensor[]>("/readings");
      setSensors(response.data);
    } catch (error) {
      console.error("Erro ao buscar sensores:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSensors();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Carregando sensores...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity style={styles.refreshButton} onPress={fetchSensors}>
        <Text style={styles.refreshText}>🔄 Atualizar</Text>
      </TouchableOpacity>

      <FlatList
        data={sensors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/sensores/${item.id}`)}
            style={styles.sensorItem}
          >
            <Text style={styles.sensorName}>{item.name}</Text>
            <Text style={styles.sensorType}>{item.type}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#555",
  },
  refreshButton: {
    padding: 12,
    backgroundColor: "#eee",
    alignItems: "center",
  },
  refreshText: {
    fontSize: 16,
    color: "#007AFF",
  },
  sensorItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  sensorName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  sensorType: {
    color: "gray",
  },
});
