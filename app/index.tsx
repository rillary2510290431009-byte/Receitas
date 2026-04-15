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
      <Ionicons name="restaurant-outline" size={100} color="#3A98FF" />
      <Text>Site de Receitas</Text>
    </View>
  );
}
