import { FlatList, Dimensions, StyleSheet } from "react-native";
import ProductCard from "./ProductCard";

const screenWidth = Dimensions.get("window").width;
const CARD_MARGIN = 12;
const NUM_COLUMNS = 2;
const cardWidth = (screenWidth - CARD_MARGIN * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

const ProductsList = ({ products, onSelect, ListHeaderComponent }) => {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() => onSelect(item)}
          cardWidth={cardWidth}
        />
      )}
      numColumns={NUM_COLUMNS}
      contentContainerStyle={{ padding: CARD_MARGIN }}
      columnWrapperStyle={{
        justifyContent: "space-between",
        marginBottom: CARD_MARGIN,
      }}
      ListHeaderComponent={ListHeaderComponent}
    />
  );
};

export default ProductsList;
