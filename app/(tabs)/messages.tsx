import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS } from "@/constants/Colors";

const TabTwoScreen = () => {
  return (
    <View style={styles.container}>
      <Text>TabTwoScreen</Text>
    </View>
  );
};

export default TabTwoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.COLOR_WHITE,
  },
});
