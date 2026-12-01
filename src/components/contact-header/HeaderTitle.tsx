import React from "react";
import { StyleSheet, Text } from "react-native";

type HeaderTitleProps = {
  title: string;
};

const HeaderTitle: React.FC<HeaderTitleProps> = ({ title }) => {
  return <Text style={styles.title}>{title}</Text>;
};

export default HeaderTitle;

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
    textAlign: "center",
  },
});
