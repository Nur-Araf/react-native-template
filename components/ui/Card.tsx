import { View } from "react-native";

export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ padding: 16, borderRadius: 8, backgroundColor: "#fff" }}>
      {children}
    </View>
  );
}
