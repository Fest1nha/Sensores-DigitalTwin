import { Stack } from "expo-router";
import Fonts from "./fonts";

export default function Layout() {
  Fonts(); // Ensure fonts are loaded
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#6200EE" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontFamily: "Poppins-Medium" },
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen name="index" options={{ title: "Página Inicial" }} />
      <Stack.Screen name="sensores/index" options={{ title: "Sensores" }} />
      <Stack.Screen
        name="sensores/[id]"
        options={{ title: "Detalhe do Sensor" }}
      />
    </Stack>
  );
}
