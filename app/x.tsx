import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import Camara from "../Pantallas/Camara";
import IngrText from "../Pantallas/IngrText";
import Inicio from "../Pantallas/Inicio";


const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Inicio" component={Inicio} />
      <Stack.Screen name="Camara" component={Camara}  />
      <Stack.Screen name="IngrText" component={IngrText} />
    </Stack.Navigator>
  );
}