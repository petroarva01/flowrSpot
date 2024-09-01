import FlowerList from "@/components/homeScreen/FlowerList";
import SearchSection from "@/components/homeScreen/SearchSection";
import Spinner from "@/components/Spinner";
import { COLORS } from "@/constants/Colors";
import { getFlowers } from "@/redux/actions/FlowerActions";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/hooks";
import { useEffect } from "react";
import { View, StyleSheet } from "react-native";

export default function HomeScreen() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // We could also fetch in the layout and display the home screen only when flowers are fetched
    dispatch(getFlowers());
  }, []);

  return (
    <View style={styles.container}>
      <SearchSection />
      <FlowerList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.COLOR_WHITE,
  },
});
