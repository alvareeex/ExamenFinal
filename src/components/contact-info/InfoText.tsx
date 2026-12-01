import { StyleSheet, Text } from "react-native";

type InfoTextProps = {
  text: string;
};

const InfoText = ({ text }: InfoTextProps) => {
  return <Text style={styles.text}>{text}</Text>;
};

export default InfoText;

const styles = StyleSheet.create({
  text: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
    color: "#000",
  },
});
