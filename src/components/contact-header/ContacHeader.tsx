import { StyleSheet, View } from "react-native";
import HeaderBar from "./HeaderBar";
import HeaderIllustration from "./HeaderIllustration";

type ContactHeaderProps = {
  title?: string;
  onBackPress: () => void;
};

const ContactHeader = ({
  title = "Contact Us",
  onBackPress,
}: ContactHeaderProps) => {
  return (
    <View style={styles.container}>
      <HeaderBar title={title} onBackPress={onBackPress} />
      <HeaderIllustration />
    </View>
  );
};

export default ContactHeader;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
});
