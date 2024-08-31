import { FONTS } from "@/constants/Fonts";
import { Text, View } from "react-native";

export default function TabTwoScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontFamily: FONTS.UBUNTU_MEDIUM }}>Explore Screen</Text>
    </View>
  );
}
