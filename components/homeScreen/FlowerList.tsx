import { FlatList, StyleSheet } from "react-native";
import React from "react";
import { useAppSelector } from "@/redux/hooks/hooks";
import FlowerListItem from "./FlowerListItem";
import { Flower } from "@/models/Flower";
import Spinner from "../Spinner";

const keyExtractor = (item: Flower) => item.id.toString();

const FlowerList = () => {
  const { flowers, loading, searchValue } = useAppSelector(
    (state) => state.flower
  );

  const data = searchValue
    ? flowers?.filter(
        (item) =>
          item.name
            .toLocaleLowerCase()
            .includes(searchValue.toLocaleLowerCase()) ||
          item.latin_name
            .toLocaleLowerCase()
            .includes(searchValue.toLocaleLowerCase())
      )
    : flowers;

  if (loading) {
    return <Spinner />;
  }

  return (
    <FlatList
      data={data}
      numColumns={2}
      renderItem={({ item }) => <FlowerListItem item={item} />}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.listContainer}
      columnWrapperStyle={styles.columnWrapper}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default FlowerList;

const styles = StyleSheet.create({
  listContainer: {
    alignItems: "center",
    gap: 12,
    marginTop: 12,
    paddingBottom: 12,
  },

  columnWrapper: {
    gap: 12,
  },
});
