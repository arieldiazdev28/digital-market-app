import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from "react-native";

const colors = {
  background: "#2D2D45",
  backgroundDark: "#24243A",
  secondary: "#F8FAFC",
  medium: "#94A3B8",
};

const CustomHeader = () => (
  <>
    <StatusBar
      backgroundColor={colors.backgroundDark}
      barStyle="light-content"
    />
    <View style={styles.header}>
      <View style={styles.headerContent}>
        <View style={styles.logoContainer}>
          <Ionicons name="storefront" size={28} color={colors.secondary} />
          <Text style={styles.logoText}>DigitalMarket</Text>
        </View>

        <View style={styles.spacer} />

        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="cart-outline" size={24} color={colors.secondary} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>
    </View>
  </>
);

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.backgroundDark,
    paddingTop: 30,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#3A3A5C",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    height: 44,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoText: {
    fontSize: 18,
    color: colors.secondary,
    marginLeft: 8,
    fontFamily: "Montserrat-Bold",
  },
  spacer: {
    flex: 1,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#3A3A5C",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
  },
});

export default CustomHeader;
