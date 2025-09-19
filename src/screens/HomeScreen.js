import { Ionicons } from "@expo/vector-icons";
import {
  Image,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import testimonios from "../../assets/testimonios";
import categorias from "../../assets/categorias";

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Titulo y subtitulo */}
      <Text style={styles.title}>Bienvenido a DigitalMarket</Text>
      <Text style={styles.subtitle}>
        Tu tienda de articulos tecnológicos favorita
      </Text>
      {/* Banner */}
      <View style={styles.bannerWrapper}>
        <Image
          source={require("../../assets/images/banner-hero.png")}
          style={styles.banner}
        />
      </View>
      {/* Categorías*/}
      <View style={styles.categoriesContainer}>
        <Text style={styles.sectionTitle}>Categorías</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categorias.map((categoria) => (
            <View key={categoria.id} style={styles.categoryCard}>
              <Ionicons name={categoria.icono} size={28} color="#0a74da" />
              <Text style={styles.categoryName}>{categoria.nombre}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
      {/*Sección de testimonios */}
      <View style={styles.testimonialsContainer}>
        <Text style={styles.sectionTitle}>Testimonios</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {testimonios.map((testimonio, index) => (
            <View
              key={testimonio.id}
              style={[
                styles.testimonialCard,
                { backgroundColor: testimonio.bgColor },
              ]}
            >
              <Text style={styles.comentario}>"{testimonio.comentario}"</Text>
              <Text style={styles.nombre}>- {testimonio.nombre}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f8",
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: "Montserrat-Bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "Nunito-Regular",
    color: "#374151",
    marginBottom: 16,
  },
  bannerWrapper: {
    width: "100%",
    maxWidth: 360,
    alignSelf: "center",
    marginBottom: 16,
  },
  banner: {
    width: "100%",
    height: 200,
    aspectRatio: 16 / 9,
    borderRadius: 12,
    resizeMode: "cover",
  },

  categoriesContainer: {
    marginTop: 24,
    marginBottom: 24,
  },
  categoryCard: {
    width: 100,
    height: 100,
    backgroundColor: "#fff",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryName: {
    marginTop: 8,
    fontFamily: "Nunito-SemiBold",
    fontSize: 14,
    color: "#1f2937",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Montserrat-Bold",
    color: "#1f2937",
    marginBottom: 12,
  },
  testimonialsContainer: {
    marginTop: 24,
    marginBottom: 24,
  },
  testimonialCard: {
    width: 200,
    height: 200,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    padding: 10,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  comentario: {
    textAlign: "center",
    fontFamily: "Nunito-Regular",
    fontSize: 18,
    color: "#374151",
    marginBottom: 6,
  },
  nombre: {
    fontFamily: "Nunito-SemiBold",
    fontSize: 14,
    color: "#0a74da",
    textAlign: "right",
  },
});

export default HomeScreen;
