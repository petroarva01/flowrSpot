import {
  ActivityIndicator,
  StyleSheet,
  ActivityIndicatorProps,
} from "react-native";
import React from "react";
import { COLORS } from "@/constants/Colors";

const Spinner = ({ ...props }: ActivityIndicatorProps) => {
  return (
    <ActivityIndicator
      color={COLORS.COLOR_PRIMARY}
      size="large"
      style={styles.spinner}
      {...props}
    />
  );
};

export default Spinner;

const styles = StyleSheet.create({
  spinner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.COLOR_WHITE,
  },
});
