"use client";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, FlatList, Text, View } from "react-native";

import Fonts from "../fonts";
import api from "@/src/services/api";

type SensorAPI = {
  id: number;
  sensorId: string;
  value: number;
  timestamp: string;
  status: string;
  historico: number[];
};

export default function SensorDetailScreen() {
  Fonts();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const sensorId = Number(id);

  const [sensores, setSensores] = useState<SensorAPI | null>(null);

  useEffect(() => {
    api
      .get(`/readings/${sensorId}`)
      .then((response) => setSensores(response.data))
      .catch((error) =>
        console.error("Erro ao buscar detalhes do sensor:", error)
      );
  }, [sensorId]);

  if (!sensores) {
    return (
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={{ fontFamily: "Poppins-Bold" }}>
          Sensor não encontrado!
        </Text>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontFamily: "Poppins-Bold" }}>
        {sensores.sensorId}
      </Text>
      <Text style={{ fontFamily: "Poppins-Bold" }}>
        Valor Atual: {sensores.value}
      </Text>
      <Text style={{ fontFamily: "Poppins-Medium" }}>
        Status: {sensores.status}
      </Text>
      <Text style={{ marginTop: 16, fontFamily: "Poppins-Bold", fontSize: 18 }}>
        Histórico:
      </Text>

      <FlatList
        data={sensores.historico}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text
            style={{
              paddingVertical: 4,
              fontFamily: "Poppins-Medium",
              fontSize: 14,
            }}
          >
            {item}
          </Text>
        )}
      />

      <Button title="Voltar" onPress={() => router.push("/sensores")} />
    </View>
  );
}
