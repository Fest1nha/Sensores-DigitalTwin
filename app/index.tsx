import { useRouter } from "expo-router";
import { Text, View, Image, StyleSheet, TouchableOpacity } from "react-native";
import Fonts from "./fonts";

export default function SplashScreen() {
  const router = useRouter();
  Fonts();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 50,
      }}
    >
      <Image
        source={require("../assets/Logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={{ fontSize: 20, fontFamily: "Poppins-Bold" }}>
        Bem-vindo ao Digital Twin
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/sensores")}
      >
        <Text style={styles.buttonText}>ENTRAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 30,
  },

  title: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Poppins-Medium",
  },
});
