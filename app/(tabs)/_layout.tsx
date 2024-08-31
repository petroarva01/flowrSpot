import TabBarIcon from "@/components/navigation/TabBarIcon";
import { IMAGES } from "@/constants/Images";
import { SCREENS } from "@/constants/Screens";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{}}>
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
