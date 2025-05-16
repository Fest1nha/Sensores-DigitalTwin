import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import mockData from '../../data/mockSensors.json';

type Sensor = {
    id: number;
    nome: string;
    valorAtual: string;
    status: string;
    historico: number[];
};

export default function SensorListScreen() {
    const router = useRouter();
    const sensores: Sensor[] = mockData;

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <FlatList
                data={sensores}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => router.push(`/sensores/${item.id}`)}
                        style={{ padding: 12, borderBottomWidth: 1, borderColor: '#ccc' }}
                    >
                        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.nome}</Text>
                        <Text>Valor Atual: {item.valorAtual}</Text>
                        <Text>Status: {item.status}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}
