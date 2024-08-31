import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS } from "@/constants/Colors";

const TabFourScreen = () => {
  return (
    <View style={styles.container}>
      <Text>TabThreeScreen</Text>
    </View>
  );
};

export default TabFourScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.COLOR_WHITE,
  },
});
