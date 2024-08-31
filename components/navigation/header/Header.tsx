import {
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React from "react";

interface Props {
  visible: boolean;
  source: ImageSourcePropType;
  style?: StyleProp<ImageStyle>;
  link?: boolean;
}

const Header = ({ visible, source, style, link }: Props) => {
  if (!visible) return;

  if (link) {
    return (
      <TouchableOpacity
        onPress={() => console.log("yaay clicked")}
        hitSlop={styles.hitSlop}
      >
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
