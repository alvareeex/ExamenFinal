import { Iconicons } from "@expo/vector-icons";
import React from "react";

type BackButtonProps = {
  onPress: () => void;
};

const BackButton: React.FC<BackButtonProps> = ({ onPress }) => {
  return (
    <Pressable onPress={onPress} style={styles.button} onPressIn={onPress}>
      <Iconicons name="chevron-back" size={18} color="#fff" />
    </Pressable>
  );
};
