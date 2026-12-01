import { StyleSheet, View } from "react-native";
import BackButton from "./BackButton";
import HeaderTitle from "./HeaderTitle";

type HeaderBarProps = {
  title: string;
  onBackPress: () => void;
};

const HeaderBar = ({ title, onBackPress }: HeaderBarProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper} pointerEvents="none">
        <HeaderTitle title={title} />
      </View>
      <BackButton onPress={onBackPress} />
    </View>
  );
};

export default HeaderBar;

const styles = StyleSheet.create({
  container: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  titleWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
});
