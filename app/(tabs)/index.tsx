import { FONTS } from "@/constants/Fonts";
import { View, Text } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontFamily: FONTS.UBUNTU_REGULAR }}>Home Screen</Text>
    </View>
  );
}
