import { Href } from "expo-router";

interface DrawerItem {
  name: string;
  path: Href<string | object>;
}

export enum DrawerItemNames {
  ITEM_FLOWERS = "Flowers",
  ITEM_LATEST_SIGHTING = "Latest Sightings",
  ITEM_FAVORITES = "Favorites",
  ITEM_SETTINGS = "Settings",
  ITEM_LOGIN = "Login",
}

export const drawerItems: DrawerItem[] = [
  {
    name: DrawerItemNames.ITEM_FLOWERS,
    path: "/(tabs)/drawer/flowers",
  },
  {
    name: DrawerItemNames.ITEM_LATEST_SIGHTING,
    path: "/(tabs)/drawer/latest-sighting",
  },
  {
    name: DrawerItemNames.ITEM_FAVORITES,
    path: "/(tabs)/drawer/favorites",
  },
  {
    name: DrawerItemNames.ITEM_SETTINGS,
    path: "/(tabs)/drawer/settings",
  },

  {
    name: DrawerItemNames.ITEM_LOGIN,
    path: "/(tabs)/drawer/login",
  },
];
