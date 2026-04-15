import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Receitas() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name="clipboard-outline" size={100} color="#3A98FF" />
     <Text style={{ fontSize: 40, fontWeight: "bold" }}>Livro de receitas</Text>
    </View>
  );
}