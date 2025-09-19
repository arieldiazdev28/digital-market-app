import { Ionicons } from "@expo/vector-icons";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

const ProductCard = ({ product, onPress, cardWidth }) => {
  const imageHeight = cardWidth;

  return (
    <TouchableOpacity
      style={[styles.card, { width: cardWidth }]}
      onPress={onPress}
    >
      <Image
        source={product.image}
        style={[styles.image, { height: imageHeight }]}
      />
      <Text style={styles.title}>{product.nombre}</Text>
      <Text style={styles.price}>${product.precio}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: "100%",
    borderRadius: 10,
  },
  title: {
    color: "#2C3E50",
    fontSize: 14,
    marginTop: 8,
    fontFamily: "Montserrat-Bold",
  },
  price: {
    fontSize: 14,
    color: "#0A74DA",
    marginTop: 4,
    fontFamily: "Montserrat-SemiBold",
  },
});

export default ProductCard;
