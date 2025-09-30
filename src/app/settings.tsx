// src/app/settings.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { getSavedBaseUrl, setBaseUrl } from "../services/api";

export default function SettingsScreen() {
  const [url, setUrl] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await getSavedBaseUrl();
      setUrl(saved);
    })();
  }, []);

  const save = async () => {
    if (!url) {
      Alert.alert("Erro", "Informe uma URL válida");
      return;
    }
    await setBaseUrl(url);
    setEditing(false);
    Alert.alert("Salvo", "URL da API atualizada.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>URL da API</Text>
      <TextInput
        style={styles.input}
        value={url}
        onChangeText={setUrl}
        editable={true}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>

      <View style={{ marginTop: 24 }}>
        <Text style={styles.info}>Dica:</Text>
        <Text style={styles.small}>
          - Emulador Android (emulator): use{" "}
          <Text style={styles.code}>http://10.0.2.2:8080/api</Text>
        </Text>
        <Text style={styles.small}>
          - Expo Go / iOS simulador:{" "}
          <Text style={styles.code}>http://localhost:8080/api</Text> ou{" "}
          <Text style={styles.code}>http://SEU_IP:8080/api</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  label: { fontSize: 16, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#6200EE",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  info: { fontWeight: "600", marginBottom: 6 },
  small: { color: "#333", marginBottom: 4 },
  code: { fontFamily: "monospace" },
});
