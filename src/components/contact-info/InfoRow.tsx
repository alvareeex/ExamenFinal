import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import InfoIcon from "./InfoIcon";
import InfoText from "./InfoText";

type InfoRowProps = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  text: string;
};

const InfoRow = ({ icon, text }: InfoRowProps) => {
  return (
    <View style={styles.row}>
      <InfoIcon name={icon} />
      <InfoText text={text} />
    </View>
  );
};

export default InfoRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
  },
});
