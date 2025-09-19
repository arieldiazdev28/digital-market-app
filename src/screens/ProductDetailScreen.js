import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

const ProductDetailScreen = ({ route }) => {
  const { product } = route.params;

  return (
    <ScrollView style={styles.container}>
      {/* Contenedor de la imagen para mantener proporción uniforme */}
      <View style={styles.imageWrapper}>
        <Image
          source={product.image}
          style={styles.image}
          resizeMode="contain" // mantiene proporción
        />
      </View>

      <Text style={styles.title}>{product.nombre}</Text>
      <Text style={styles.price}>${product.precio}</Text>
      <Text style={styles.description}>{product.descripcion}</Text>

      {/* Contenedor de botones */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.cartButton}>
          <Ionicons name="cart-outline" size={30} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Comprar ahora</Text>
        </TouchableOpacity>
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
  imageWrapper: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: 12,
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  title: {
    fontSize: 24,
    fontFamily: "Montserrat-Bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontFamily: "Montserrat-SemiBold",
    color: "#0a74da",
    marginBottom: 12,
  },
  description: {
    fontSize: 18,
    fontFamily: "Nunito-Regular",
    color: "#374151",
    lineHeight: 22,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  cartButton: {
    backgroundColor: "#0a74da",
    padding: 12,
    borderRadius: 12,
    flex: 1,
    alignItems: "center",
    marginRight: 8,
  },
  buyButton: {
    backgroundColor: "#1f2937",
    padding: 14,
    borderRadius: 12,
    flex: 2,
    alignItems: "center",
  },
  buyButtonText: {
    color: "#fff",
    fontFamily: "Montserrat-Bold",
    fontSize: 16,
  },
});

export default ProductDetailScreen;
