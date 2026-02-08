import { Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Screen from "@/components/Screen";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();

  return (
    <Screen>
      <Text>Product ID: {id}</Text>
    </Screen>
  );
}
