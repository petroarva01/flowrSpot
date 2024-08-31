import Header from "@/components/navigation/header/Header";
import TabBarIcon from "@/components/navigation/TabBarIcon";
import { COLORS } from "@/constants/Colors";
import { IMAGES } from "@/constants/Images";
import { SCREENS } from "@/constants/Screens";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, Platform } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: styles.header,
        headerLeft: () => (
          <Header
            source={IMAGES.PL_ICON_DOTS}
            visible={Platform.OS === "android"}
            style={styles.dotsIconAndroid}
            link
          />
        ),
        headerRight: () => (
          <Header
            source={IMAGES.PL_ICON_DOTS}
            visible={Platform.OS === "ios"}
            style={styles.dotsIconIOS}
            link
          />
        ),
        headerTitle: () => <Header source={IMAGES.PL_LOGO} visible />,
        headerTitleAlign: "center",
      }}
    >
      <Tabs.Screen
        name={SCREENS.HOME_SCREEN}
        options={{
          title: "",
          tabBarIcon: () => <TabBarIcon source={IMAGES.TAB_FAVORITES_ICON} />,
        }}
      />
      <Tabs.Screen
        name={SCREENS.MESSAGES_SCREEN}
        options={{
          title: "",
          tabBarIcon: () => <TabBarIcon source={IMAGES.TAB_COMMENT_ICON} />,
        }}
      />

      <Tabs.Screen
        name={SCREENS.NEW_SIGHTING_SCREEN}
        options={{
          title: "",
          tabBarIcon: () => (
            <TabBarIcon source={IMAGES.TAB_NEW_SIGHTING_ICON} />
          ),
        }}
      />
      <Tabs.Screen
        name={SCREENS.SIGHTING_SCREEN}
        options={{
          title: "",
          tabBarIcon: () => <TabBarIcon source={IMAGES.TAB_COMMENT_ICON} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.COLOR_WHITE,
  },

  dotsIconIOS: {
    marginRight: 23,
  },

  dotsIconAndroid: {
    marginLeft: 22,
  },
});
