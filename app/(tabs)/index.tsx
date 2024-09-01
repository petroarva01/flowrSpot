import FlowerList from "@/components/homeScreen/FlowerList";
import SearchSection from "@/components/homeScreen/SearchSection";
import { COLORS } from "@/constants/Colors";
import { View, StyleSheet } from "react-native";

export default function HomeScreen() {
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
