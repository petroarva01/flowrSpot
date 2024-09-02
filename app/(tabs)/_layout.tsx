import Header from "@/components/navigation/Header";
import TabBarIcon from "@/components/navigation/TabBarIcon";
import { COLORS } from "@/constants/Colors";
import { IMAGES } from "@/constants/Images";
import { SCREENS } from "@/constants/Screens";
import { Tabs, useSegments } from "expo-router";
import React from "react";
import { StyleSheet, Platform } from "react-native";

export default function TabLayout() {
  const segments = useSegments();

  return (
    <Tabs
      screenOptions={{
        headerStyle: styles.header,
        headerLeft: () =>
          Platform.OS === "android" ? (
            <Header
              source={IMAGES.PL_ICON_DOTS}
              visible={Platform.OS === "android"}
              style={styles.dotsIconAndroid}
              link
            />
          ) : (
            <Header
              source={IMAGES.PL_ICON_BACK}
              visible={segments[1] === "drawer"}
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
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              source={
                focused
                  ? IMAGES.TAB_FAVORITES_ACTIVE
                  : IMAGES.TAB_FAVORITES_ICON
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name={SCREENS.MESSAGES_SCREEN}
        options={{
          title: "",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              source={
                focused ? IMAGES.TAB_COMMENT_ACTIVE : IMAGES.TAB_COMMENT_ICON
              }
            />
          ),
        }}
      />

      <Tabs.Screen
        name={SCREENS.NEW_SIGHTING_SCREEN}
        options={{
          title: "",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              source={
                focused
                  ? IMAGES.TAB_NEW_SIGHTING_ACTIVE
                  : IMAGES.TAB_NEW_SIGHTING_ICON
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name={SCREENS.SIGHTING_SCREEN}
        options={{
          title: "",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              source={focused ? IMAGES.TAB_PIN_ACTIVE : IMAGES.TAB_PIN_ICON}
            />
          ),
        }}
      />
      <Tabs.Screen
        name={SCREENS.CUSTOM_DRAWER_NAVIGATOR}
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name={`${SCREENS.FLOWER_DETAILS_SCREEN}/[id]`}
        options={{
          href: null,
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
