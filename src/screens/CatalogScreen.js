import { useState, useEffect } from "react";
import {
  Text,
  ScrollView,
  View,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import ProductsList from "../components/ProductsList";
import productsData from "../../assets/products";

const CatalogScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setProducts(productsData);
      setLoading(false);
    }, 3000);
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0a74da" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ProductsList
        products={products}
        onSelect={(item) =>
          navigation.navigate("Detalle del producto", { product: item })
        }
        ListHeaderComponent={
          <>
            <Text style={styles.title}>Nuestros productos</Text>
            <Text style={styles.subtitle}>
              Tecnología de primera calidad al mejor precio, hecha para tí...
            </Text>
          </>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontFamily: "Montserrat-Bold",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "Nunito-Regular",
    color: "#374151",
    marginBottom: 16,
    textAlign: "center",
  },
});
export default CatalogScreen;
