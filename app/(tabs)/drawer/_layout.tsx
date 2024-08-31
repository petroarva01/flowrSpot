import { SCREENS } from "@/constants/Screens";
import { Stack } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name={SCREENS.DRAWER_MENU_SCREEN} />
      <Stack.Screen name={SCREENS.FLOWERS_SCREEN} />
      <Stack.Screen name={SCREENS.LATEST_SIGHTING_SCREEN} />
      <Stack.Screen name={SCREENS.FAVOURITES_SCREEN} />
      <Stack.Screen name={SCREENS.SETTINGS_SCREEN} />
      <Stack.Screen name={SCREENS.LOGIN_SCREEN} />
      <Stack.Screen name={SCREENS.REGISTER_SCREEN} />
    </Stack>
  );
}
