"use cliente";
import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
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

export default function SensorListScreen() {
  Fonts();
  const router = useRouter();
  const [sensores, setSensores] = useState<SensorAPI[]>([]);

  useEffect(() => {
    api
      .get("/readings")
      .then((response) => setSensores(response.data))
      .catch((error) => console.error("Erro ao buscar sensores:", error));
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={sensores}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/sensores/${item.id}`)}
            style={{ padding: 12, borderBottomWidth: 1, borderColor: "#ccc" }}
          >
            <Text
              style={{
                fontSize: 18,
                fontFamily: "Poppins-Bold",
              }}
            >
              {item.sensorId}
            </Text>
            <Text style={{ fontFamily: "Poppins-Medium" }}>
              Valor Atual: {item.value}
            </Text>
            <Text style={{ fontFamily: "Poppins-Medium" }}>
              Status: {item.status}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
