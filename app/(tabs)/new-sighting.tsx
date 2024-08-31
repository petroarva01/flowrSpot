import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS } from "@/constants/Colors";

const TabThreeScreen = () => {
  return (
    <View style={styles.container}>
      <Text>sighting</Text>
    </View>
  );
};

export default TabThreeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.COLOR_WHITE,
  },
});
