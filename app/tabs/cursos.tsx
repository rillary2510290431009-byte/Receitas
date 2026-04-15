import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Cursos() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name="play-outline" size={100} color="#3A98FF" />
     <Text style={{ fontSize: 30, fontWeight: "bold" }}>Aprenda a cozinhar</Text>
    </View>
  );
}