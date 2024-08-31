import { Image, ImageSourcePropType, StyleSheet } from "react-native";
import React from "react";

interface Props {
  source: ImageSourcePropType;
}
const TabBarIcon = ({ source }: Props) => {
  return <Image source={source} style={styles.icon} />;
};

const styles = StyleSheet.create({
  icon: {
    width: 30,
    height: 30,
    marginTop: 11,
  },
});

export default TabBarIcon;
