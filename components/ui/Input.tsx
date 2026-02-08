import { TextInput } from "react-native";

export default function Input(props: any) {
  return (
    <TextInput
      {...props}
      style={{
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        borderRadius: 6,
      }}
    />
  );
}
