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
      <Ionicons name="tv" size={100} color="rgb(42, 112, 218)" />
      <Text style={{ fontSize: 40, fontWeight: "bold" }}>VideoAulas</Text>
    </View>
  );
}