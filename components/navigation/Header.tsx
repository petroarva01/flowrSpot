import {
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { IMAGES } from "@/constants/Images";

interface Props {
  visible: boolean;
  source: ImageSourcePropType;
  style?: StyleProp<ImageStyle>;
  link?: boolean;
}

const Header = ({ visible, source, style, link }: Props) => {
  const router = useRouter();

  const handleOnPress = () => {
    source === IMAGES.PL_ICON_BACK
      ? router.back()
      : router.navigate("/(tabs)/drawer");
  };

  if (!visible) return;

  if (link) {
    return (
      <TouchableOpacity onPress={handleOnPress} hitSlop={styles.hitSlop}>
        <Image source={source} style={style} />
      </TouchableOpacity>
    );
  }

  return <Image source={source} style={style} />;
};

export default Header;

const styles = StyleSheet.create({
  hitSlop: { top: 25, bottom: 25, left: 15, right: 15 },
});
