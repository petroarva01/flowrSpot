import { StyleSheet, Text, View } from "react-native";
import React from "react";
import DrawerList from "@/components/drawer/DrawerList";
import { COLORS } from "@/constants/Colors";

const CustomDrawerScreen = () => {
  return (
    <View style={styles.container}>
      <DrawerList />
    </View>
  );
};

export default CustomDrawerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.COLOR_WHITE,
  },
});
