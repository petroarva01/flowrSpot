import {
  ImageBackground,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { Flower } from "@/models/Flower";
import { COLORS } from "@/constants/Colors";
import { LinearGradient } from "expo-linear-gradient";
import { FONTS } from "@/constants/Fonts";
import { Link } from "expo-router";

interface Props {
  item: Flower;
}

const FlowerListItem = ({ item }: Props) => {
  return (
    <Link
      href={{
        pathname: "/(tabs)/flowerDetails/[id]",
        params: {
          id: item.id,
          item: JSON.stringify(item),
        },
      }}
      asChild
    >
      <Pressable>
        <ImageBackground
          style={styles.container}
          imageStyle={styles.bgImage}
          resizeMode="cover"
          source={{ uri: item.profile_picture }}
        >
          <LinearGradient
            colors={[COLORS.BLACK_OPACITY_0, COLORS.BLACK_OPACITY_7]}
            style={styles.linearContainer}
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.subTitle}>{item.latin_name}</Text>

            <View style={styles.sightings}>
              <Text style={styles.sightingsTitle}>
                {item.sightings} sightings
              </Text>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Pressable>
    </Link>
  );
};

export default FlowerListItem;

const styles = StyleSheet.create({
  container: {
    width: Platform.OS === "android" ? 160 : 170,
    height: 203,
  },

  bgImage: {
    borderRadius: 5,
  },

  linearContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
  },

  title: {
    fontFamily: FONTS.UBUNTU_MEDIUM,
    color: COLORS.COLOR_WHITE,
    fontSize: 16,
    lineHeight: 12,
    textAlign: "center",
  },

  subTitle: {
    fontFamily: FONTS.UBUNTU_LIGHT_ITALIC,
    fontSize: 9.6,
    lineHeight: 9.6,
    textAlign: "center",
    color: COLORS.COLOR_WHITE,
    opacity: 0.7,
    marginTop: 9,
    marginBottom: 15,
  },

  sightings: {
    backgroundColor: COLORS.BLACK_OPACITY_5,
    width: 82.4,
    borderRadius: 50,
    paddingHorizontal: 12.2,
    paddingTop: 6.2,
    paddingBottom: 7.8,
  },

  sightingsTitle: {
    color: COLORS.COLOR_WHITE,
    fontFamily: FONTS.UBUNTU_MEDIUM,
    textAlign: "center",
    fontSize: 9.6,
    lineHeight: 9.6,
  },
});
