import {
  View,
  Text,
  StyleSheet,
  Linking,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ContactScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Información de contacto</Text>
      <Text style={styles.subtitle}>
        ¿Tienes dudas? Ven a nuestra tienda o escríbenos por cualquiera de los
        siguientes medios:
      </Text>
      {/* Dirección */}
      <View style={styles.item}>
        <Ionicons name="location-outline" size={24} color="#0a74da" />
        <Text style={styles.text}>
          Sobre Boulevard de "Los Héroes", Plaza Salamanca, #1
        </Text>
      </View>

      {/* Teléfono */}
      <TouchableOpacity
        style={styles.item}
        onPress={() => Linking.openURL("tel:+50312345678")}
      >
        <Ionicons name="call-outline" size={24} color="#0a74da" />
        <Text style={styles.text}>+503 2280 7856</Text>
      </TouchableOpacity>

      {/* Redes Sociales */}
      <View style={styles.item}>
        <Ionicons name="logo-facebook" size={24} color="#0a74da" />
        <Text style={styles.text}>DigitalMarket</Text>
      </View>

      <View style={styles.item}>
        <Ionicons name="logo-instagram" size={24} color="#0a74da" />
        <Text style={styles.text}>@digitalmarket_sv</Text>
      </View>

      <View style={styles.item}>
        <Ionicons name="logo-whatsapp" size={24} color="#0a74da" />
        <Text style={styles.text}>+503 6792 5678</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontFamily: "Montserrat-Bold",
    color: "#1f2937",
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "Nunito-Regular",
    color: "#374151",
    marginBottom: 16,
    textAlign: "justify",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    marginLeft: 12,
    fontSize: 16,
    fontFamily: "Nunito-Regular",
    color: "#374151",
  },
});

export default ContactScreen;
