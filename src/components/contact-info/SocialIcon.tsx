import {
    Image,
    ImageSourcePropType,
    Pressable,
    StyleSheet,
} from "react-native";

type SocialIconProps = {
  source: ImageSourcePropType;
  onPress?: () => void;
};

const SocialIcon = ({ source, onPress }: SocialIconProps) => {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Image source={source} style={styles.image} resizeMode="contain" />
    </Pressable>
  );
};

export default SocialIcon;

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 40,
    height: 40,
  },
});
