import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";
import { Flower } from "@/models/Flower";

const FlowerDetailsScreen = () => {
  const params = useLocalSearchParams();
  const stringifyItem = params.item;
  const item: Flower = JSON.parse(stringifyItem as string);

  return (
    <View style={styles.container}>
      <Text>name: {item.name}</Text>
      <Text>latin_name: {item.latin_name}</Text>
      <Text>sightings: {item.sightings}</Text>
    </View>
  );
};

export default FlowerDetailsScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 20,
    gap: 5,
  },
});
