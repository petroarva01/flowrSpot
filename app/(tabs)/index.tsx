import { FONTS } from "@/constants/Fonts";
import { IMAGES } from "@/constants/Images";
import { View, Text, Image } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontFamily: FONTS.UBUNTU_REGULAR }}>Home Screen</Text>
      <Image source={IMAGES.PL_LOGO} />
    </View>
  );
}
