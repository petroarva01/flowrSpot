import Spinner from "@/components/Spinner";
import { COLORS } from "@/constants/Colors";
import { FONTS } from "@/constants/Fonts";
import { IMAGES } from "@/constants/Images";
import { getFlowers } from "@/redux/actions/FlowerActions";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/hooks";
import { useEffect } from "react";
import { View, Text, Image } from "react-native";

export default function HomeScreen() {
  const dispatch = useAppDispatch();

  const { loading } = useAppSelector((store) => store.flower);

  useEffect(() => {
    // We could also fetch in the layout and display the home screen only when flowers are fetched
    dispatch(getFlowers());
  }, []);

  if (loading) {
    return <Spinner />;
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.COLOR_WHITE,
      }}
    >
      <Text style={{ fontFamily: FONTS.UBUNTU_REGULAR }}>Home Screen</Text>
      <Image source={IMAGES.PL_LOGO} />
    </View>
  );
}
