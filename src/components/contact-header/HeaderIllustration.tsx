import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";

type HeaderIllustrationProps = {
  source?: ImageSourcePropType;
};
const HeaderIllustration = ({
  source = require("../../../assets/images/contact-us.jpg"),
}: HeaderIllustrationProps) => {
  return (
    <View style={styles.container}>
      <Image source={source} style={styles.image} resizeMode="contain" />
    </View>
  );
};

export default HeaderIllustration;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 240,
    borderRadius: 20,
    overflow: "hidden",
    marginTop: 10,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
