import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { IMAGES } from "@/constants/Images";
import { COLORS } from "@/constants/Colors";
import { FONTS } from "@/constants/Fonts";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { searchFlowers } from "@/redux/slices/FlowerSlice";

const SearchSection = () => {
  const [searchValue, setSearchValue] = useState("");
  const dispatch = useAppDispatch();

  return (
    <ImageBackground source={IMAGES.PL_HERO} style={styles.container}>
      <Text style={styles.title}>Discover flowers around you</Text>

      <Text style={styles.subTitle}>
        {/* 8.427 is hardcoded, also we could count this value */}
        Explore between more than 8.427 sightings
      </Text>

      <View style={styles.InputContainer}>
        <TextInput
          onChangeText={setSearchValue}
          value={searchValue}
          style={styles.searchInput}
          placeholder="Looking for something specific?"
          selectionColor={COLORS.COLOR_PRIMARY}
          cursorColor={COLORS.COLOR_PRIMARY}
        />

        {/* If you search empty value it will return all flowers */}
        {/* Debouncing probably would be the best solution for this one */}
        <TouchableOpacity onPress={() => dispatch(searchFlowers(searchValue))}>
          <Image
            source={IMAGES.SEARCH_ICON}
            style={styles.searchIcon}
            testID="search"
          />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default SearchSection;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 315,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: COLORS.COLOR_WHITE,
    fontFamily: FONTS.UBUNTU_LIGHT,
    fontSize: 24,
    lineHeight: 29,
    textAlign: "center",
    maxWidth: 247,
  },

  subTitle: {
    fontFamily: FONTS.UBUNTU_LIGHT,
    fontSize: 15,
    lineHeight: 17,
    textAlign: "center",
    color: COLORS.COLOR_WHITE,
    marginTop: 26,
    marginBottom: 29,
    opacity: 0.7,
  },

  InputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  searchInput: {
    backgroundColor: COLORS.COLOR_WHITE,
    width: 312,
    marginLeft: 20,
    borderRadius: 5,
    paddingVertical: 15,
    paddingHorizontal: 20,
    fontSize: 14,
    lineHeight: 18,
    fontFamily: FONTS.UBUNTU_REGULAR,
    color: COLORS.COLOR_GRAY_DARK,
  },

  searchIcon: {
    right: 35,
  },
});
