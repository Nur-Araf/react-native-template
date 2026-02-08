import { Pressable, Text, StyleSheet, PressableProps } from "react-native";

type ButtonProps = PressableProps & {
  title: string;
};

export default function Button({ title, ...props }: ButtonProps) {
  return (
    <Pressable style={styles.button} {...props}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 12,
    backgroundColor: "#000",
    borderRadius: 6,
    marginBottom: 10,
  },
  text: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500",
  },
});
