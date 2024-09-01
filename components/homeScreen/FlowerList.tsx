import { FlatList, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/hooks";
import FlowerListItem from "./FlowerListItem";
import { Flower } from "@/models/Flower";
import Spinner from "../Spinner";
import { getFlowers } from "@/redux/actions/FlowerActions";

const keyExtractor = (item: Flower) => item.id.toString() + item.name;

const FlowerList = () => {
  const { data, loading, searchValue } = useAppSelector(
    (state) => state.flower
  );
  const [page, setPage] = useState(1);
  const dispatch = useAppDispatch();

  const handleLoadMore = () => {
    if (page < data.meta.pagination.total_pages) setPage(page + 1);
  };

  useEffect(() => {
    dispatch(getFlowers(page));
  }, [page]);

  const filteredData = searchValue
    ? data?.flowers?.filter(
        (item) =>
          item.name
            .toLocaleLowerCase()
            .includes(searchValue.toLocaleLowerCase()) ||
          item.latin_name
            .toLocaleLowerCase()
            .includes(searchValue.toLocaleLowerCase())
      )
    : data.flowers;

  if (loading && page === 1) {
    return <Spinner />;
  }

  return (
    <FlatList
      data={filteredData}
      numColumns={2}
      renderItem={({ item }) => <FlowerListItem item={item} />}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.listContainer}
      columnWrapperStyle={styles.columnWrapper}
      showsVerticalScrollIndicator={false}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        loading ? <Spinner style={styles.spinner} size="large" /> : null
      }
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

  spinner: {
    alignItems: "center",
  },
});
