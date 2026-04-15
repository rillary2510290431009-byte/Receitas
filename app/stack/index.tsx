import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name="home-outline" size={25} color="#3A98FF" />
      <Text>Bem-Vindo</Text>
    </View>
  );
}
