import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, FlatList, Text, View } from 'react-native';
import mockData from '../../data/mockSensors.json';

type Sensor = {
  id: number;
  nome: string;
  valorAtual: string;
  status: string;
  historico: number[];
};

export default function SensorDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const sensorId = Number(id);

  const sensor = mockData.find((s: Sensor) => s.id === sensorId);

  if (!sensor) {
    return (
      <View style={{ flex: 1, padding: 16 }}>
        <Text>Sensor não encontrado!</Text>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{sensor.nome}</Text>
      <Text>Valor Atual: {sensor.valorAtual}</Text>
      <Text>Status: {sensor.status}</Text>
      <Text style={{ marginTop: 16, fontWeight: 'bold' }}>Histórico:</Text>

      <FlatList
        data={sensor.historico}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={{ paddingVertical: 4 }}>{item}</Text>
        )}
      />

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
