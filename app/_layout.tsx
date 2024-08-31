import { FONTS } from "@/constants/Fonts";
import { store } from "@/redux/store";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";
import { Provider } from "react-redux";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    [FONTS.UBUNTU_LIGHT]: require("../assets/fonts/Ubuntu-Light.ttf"),
    [FONTS.UBUNTU_LIGHT_ITALIC]: require("../assets/fonts/Ubuntu-LightItalic.ttf"),
    [FONTS.UBUNTU_MEDIUM]: require("../assets/fonts/Ubuntu-Medium.ttf"),
    [FONTS.UBUNTU_REGULAR]: require("../assets/fonts/Ubuntu-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </Provider>
  );
}
