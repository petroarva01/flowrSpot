import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { DrawerItemNames, drawerItems } from "@/constants/DrawerItems";
import { FONTS } from "@/constants/Fonts";
import { COLORS } from "@/constants/Colors";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const DrawerList = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {drawerItems.map((item, index) => (
        <Text
          key={`${item.name}+${index}`}
          onPress={() => router.navigate(item.path)}
          style={[
            styles.drawerItem,
            item.name === DrawerItemNames.ITEM_LOGIN && styles.textPrimary,
          ]}
        >
          {item.name}
        </Text>
      ))}

      <LinearGradient
        colors={[COLORS.COLOR_PRIMARY, COLORS.COLOR_PRIMARY_GRADIENT]}
        style={styles.newAccountButton}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity
          onPress={() => router.navigate("/drawer/register")}
          hitSlop={styles.hitSlop}
        >
          <Text style={styles.buttonText}>New Account</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

export default DrawerList;

const styles = StyleSheet.create({
  container: {
    gap: 52,
    marginLeft: 31,
    marginTop: 53,
  },
  drawerItem: {
    fontSize: 14,
    lineHeight: 14,
    fontFamily: FONTS.UBUNTU_MEDIUM,
    color: COLORS.COLOR_GRAY_DARK,
  },

  textPrimary: {
    color: COLORS.COLOR_PRIMARY,
  },

  newAccountButton: {
    backgroundColor: COLORS.COLOR_PRIMARY,
    paddingVertical: 13,
    paddingHorizontal: 27,
    borderRadius: 20,
    width: 140,
  },

  buttonText: {
    color: COLORS.COLOR_WHITE,
    fontSize: 14,
    lineHeight: 14,
    fontFamily: FONTS.UBUNTU_MEDIUM,
  },

  hitSlop: { top: 25, bottom: 25, left: 15, right: 15 },
});
