import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { apiGet, apiPost } from "../../services/api";
import { VictoryChart, VictoryLine } from "victory-native";

interface Reading {
  timestamp: string;
  value: number;
}

export default function SensorDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [data, setData] = useState<Reading[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await apiGet<Reading[]>(`/readings/${id}`);
      setData(response.data);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
      Alert.alert("Erro", "Não foi possível carregar os dados do sensor.");
    } finally {
      setLoading(false);
    }
  };

  const registrarLeitura = async () => {
    try {
      await apiPost("/readings", {
        sensorId: Number(id),
        value: Math.random() * 100,
        timestamp: new Date().toISOString(),
      });
      loadData();
    } catch (error) {
      console.error("Erro ao registrar leitura:", error);
      Alert.alert("Erro", "Não foi possível registrar a leitura.");
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Carregando histórico...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico do Sensor {id}</Text>
      {data.length > 0 ? (
        <VictoryChart>
          <VictoryLine
            data={data.map((d) => ({
              x: new Date(d.timestamp),
              y: d.value,
            }))}
          />
        </VictoryChart>
      ) : (
        <Text style={styles.noData}>Nenhuma leitura registrada ainda.</Text>
      )}
      <View style={styles.buttonContainer}>
        <Button title="🔄 Atualizar" onPress={loadData} />
        <View style={{ height: 12 }} />
        <Button title="➕ Registrar Leitura" onPress={registrarLeitura} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 16, color: "#555" },
  title: { fontSize: 20, marginBottom: 16, fontWeight: "bold" },
  noData: { textAlign: "center", marginVertical: 20, color: "gray" },
  buttonContainer: { marginTop: 24 },
});
