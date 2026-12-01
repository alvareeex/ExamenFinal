import { StyleSheet, View } from "react-native";
import InfoRow from "./InfoRow";
import SocialRow from "./SocialRow";

type ContactInfoProps = {
  address?: string;
  schedule?: string;
  phone?: string;
};

const ContactInfo = ({
  address = "Connaught Place, Delhi, 110001",
  schedule = "08-00 to 22-00 , All days of week",
  phone = "1800-420-8400",
}: ContactInfoProps) => {
  return (
    <View style={styles.container}>
      <InfoRow icon="location-sharp" text={address} />
      <InfoRow icon="time" text={schedule} />
      <InfoRow icon="call" text={phone} />
      <SocialRow />
    </View>
  );
};

export default ContactInfo;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
});
