import { StyleSheet, Text, View } from "react-native";
import Screen from "@/components/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function HomeTab() {
  return (
    <Screen>
      {/* Header */}
      <Header title="Dashboard" />

      {/* Card Section */}
      <Card>
        <Text style={styles.title}>Welcome 👋</Text>
        <Text style={styles.subtitle}>
          This is a basic UI using your shared components.
        </Text>
      </Card>

      {/* Form Section */}
      <View style={styles.form}>
        <Input placeholder="Email" />
        <Input placeholder="Password" secureTextEntry />

        <Button title="Continue" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  subtitle: {
    color: "#555",
  },
  form: {
    marginTop: 20,
    gap: 12,
  },
});
