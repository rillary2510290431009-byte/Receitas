import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Opcoes() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name="list-outline" size={100} color="#3A98FF" />
     <Text style={{ fontSize: 30, fontWeight: "bold" }}>Opções</Text>
     <Text style={{ fontSize: 30, fontWeight: "bold" }}>doce / salgado</Text>
    </View>
  );
}