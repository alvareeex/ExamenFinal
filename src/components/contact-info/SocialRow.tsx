import { Linking, StyleSheet, View } from "react-native";
import SocialIcon from "./SocialIcon";

type SocialRowProps = {
  twitterUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
};

const SocialRow = ({
  twitterUrl = "https://twitter.com",
  facebookUrl = "https://facebook.com",
  instagramUrl = "https://instagram.com",
}: SocialRowProps) => {
  return (
    <View style={styles.row}>
      <SocialIcon
        source={require("../../../assets/images/twitter.png")}
        onPress={() => Linking.openURL(twitterUrl)}
      />
      <SocialIcon
        source={require("../../../assets/images/facebook.png")}
        onPress={() => Linking.openURL(facebookUrl)}
      />
      <SocialIcon
        source={require("../../../assets/images/instagram.png")}
        onPress={() => Linking.openURL(instagramUrl)}
      />
    </View>
  );
};

export default SocialRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginTop: 12,
  },
});
