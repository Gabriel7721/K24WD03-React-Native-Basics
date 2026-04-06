import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const handleFollowPress = () => {
    Alert.alert("Follow", "You followed this profile", [{ text: "OK" }]);
  };

  const handleMessagePress = () => {
    Alert.alert("Message", "Message button was pressed", [{ text: "OK" }]);
  };

  const handleShowAlert = () => {
    Alert.alert(
      "Profile Info",
      "This is a mini React Native profile card project",
      [{ text: "OK" }],
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          style={styles.image}
          source={require("../assets/images/image.png")}
        />
        <Text style={styles.name}>Luigi Andolini</Text>
        <Text style={styles.job}>React Native Newbie</Text>
        <Text style={styles.description} numberOfLines={2}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
          quae ut earum, labore dolor quod est ipsum eos animi, totam a corporis
          neque iste sunt. Cupiditate enim pariatur unde rem. Fuga sit odio
          eaque quam, obcaecati odit magni pariatur cupiditate aliquam culpa
          nisi ipsa consequatur impedit quis, quae itaque quidem eveniet
          corrupti praesentium aperiam ea? Qui accusamus voluptate sit sequi?
        </Text>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.followButton}
            onPress={handleFollowPress}>
            <Text style={styles.followButtonText}>Follow</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.messageButton}
            onPress={handleMessagePress}>
            <Text>Message</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.alertButtonWrapper}>
          <Button title="SHOW ALERT" onPress={handleShowAlert}></Button>
        </View>
        <Text style={styles.platformText}>You are using android</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ccc",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    marginBottom: 16,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 24,
    alignItems: "center",
    maxWidth: 350,
    borderRadius: 18,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 6,
    shadowOpacity: 0.3,
    shadowColor: "black",
  },
  platformText: {
    fontSize: 11,
    color: "#a7a7a7",
    marginTop: 8,
  },

  alertButtonWrapper: {
    width: "100%",
    marginBottom: 16,
    marginTop: 6,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 6,
    shadowOpacity: 0.3,
    shadowColor: "black",
  },

  messageButton: {
    backgroundColor: "#979797",
    paddingHorizontal: 20,
    paddingVertical: 10,
    fontSize: 13,
    borderRadius: 8,
  },

  followButton: {
    backgroundColor: "blue",
    paddingHorizontal: 20,
    paddingVertical: 10,
    fontSize: 15,
    borderRadius: 8,
  },

  followButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },

  actionRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#565656",
    textAlign: "center",
    marginBottom: 18,
    lineHeight: 20,
    paddingHorizontal: 8,
  },

  job: {
    fontSize: 16,
    color: "dodgerblue",
    marginBottom: 12,
    fontWeight: 700,
  },

  name: {
    fontSize: 24,
    fontWeight: 800,
    color: "#131313",
    marginBottom: 5,
  },
});
