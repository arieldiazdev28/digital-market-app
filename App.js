//Importando las librerías de elementos de React Native, fuentes e íconos
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

//Importando las librerías necesarias para la navegación
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

//Importando header
import CustomHeader from "./src/components/CustomHeader";

//Importando screens
import HomeScreen from "./src/screens/HomeScreen";
import CatalogScreen from "./src/screens/CatalogScreen";
import ProductDetailScreen from "./src/screens/ProductDetailScreen";
import ContactScreen from "./src/screens/ContactScreen";

//Crea la navegación de la barra de pestañas
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

//Stack que contiene al catálogo y al detalle del producto seleccionado
function CatalogStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Productos"
        component={CatalogScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detalle del producto"
        component={ProductDetailScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  //Se cargan las fuentes desde la carpeta "assets"
  const [fontsLoaded] = useFonts({
    "Montserrat-Regular": require("./assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-SemiBold": require("./assets/fonts/Montserrat-SemiBold.ttf"),
    "Montserrat-Bold": require("./assets/fonts/Montserrat-Bold.ttf"),
    "Nunito-Regular": require("./assets/fonts/Nunito-Regular.ttf"),
    "Nunito-SemiBold": require("./assets/fonts/Nunito-SemiBold.ttf"),
    "Nunito-Bold": require("./assets/fonts/Nunito-Bold.ttf"),
  });

  // Mientras se cargan las fuentes no se muestra nada
  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/*Header*/}
      <CustomHeader />
      {/*Navegación dentro de la aplicación*/}
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: "#24243A",
              borderTopColor: "#3A3A5C",
              borderTopWidth: 1,
            },
            tabBarActiveTintColor: "#F8FAFC",
            tabBarInactiveTintColor: "#94A3B8",
          }}
        >
          <Tab.Screen
            name="Inicio"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ focused, color, size }) => (
                <Ionicons
                  name={focused ? "home" : "home-outline"}
                  size={size}
                  color={color}
                />
              ),
            }}
          />
          <Tab.Screen
            name="Catálogo"
            component={CatalogStack}
            options={{
              tabBarIcon: ({ focused, color, size }) => (
                <Ionicons
                  name={focused ? "grid" : "grid-outline"}
                  size={size}
                  color={color}
                />
              ),
            }}
          />

          <Tab.Screen
            name="Contacto"
            component={ContactScreen}
            options={{
              tabBarIcon: ({ focused, color, size }) => (
                <Ionicons
                  name={focused ? "mail" : "mail-outline"}
                  size={size}
                  color={color}
                />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
