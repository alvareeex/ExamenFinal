import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";

type InfoIconProps = {
  name: React.ComponentProps<typeof Ionicons>["name"];
  color?: string;
};

const InfoIcon = ({ name, color = "#F57C00" }: InfoIconProps) => {
  return (
    <View style={styles.container}>
      <Ionicons name={name} size={20} color={color} />
    </View>
  );
};

export default InfoIcon;

const styles = StyleSheet.create({
  container: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#22C55E",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
});
