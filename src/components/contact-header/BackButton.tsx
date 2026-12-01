import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet } from "react-native";

type BackButtonProps = {
  onPress: () => void;
};

const BackButton: React.FC<BackButtonProps> = ({ onPress }) => {
  return (
    <Pressable onPress={onPress} style={styles.button} onPressIn={onPress}>
      <Ionicons name="chevron-back" size={18} color="#fff" />
    </Pressable>
  );
};
export default BackButton;

const styles = StyleSheet.create({
  button: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
});
