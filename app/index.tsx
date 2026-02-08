import { StyleSheet, Text } from "react-native";
import { Link } from "expo-router";
import Screen from "../components/Screen";
import Button from "../components/ui/Button";

export default function Home() {
  return (
    <Screen>
      <Text style={styles.title}>Home (index)</Text>

      <Link href="/login" asChild>
        <Button title="Go to Login" />
      </Link>

      <Link href="/register" asChild>
        <Button title="Go to Register" />
      </Link>

      <Link href="/home" asChild>
        <Button title="Go to Home Tab" />
      </Link>

      <Link href="/profile" asChild>
        <Button title="Go to Profile" />
      </Link>

      <Link href="/settings" asChild>
        <Button title="Go to Settings" />
      </Link>

      <Link href="/product" asChild>
        <Button title="Go to Product List" />
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
});
