import { textIA } from "@/IA/ia";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { Colors } from "../Color";
import { CustomInput } from "../Componentes/Input";
const Ingresar = () => {
  const [ingredientes, setIngredientes] = useState("");



    
  const ia = () => {
   textIA(ingredientes);
  };
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Ingresar Ingredientes</Text>
      <CustomInput
        placeholder="Ingredientes..."
        value={ingredientes}
        onChangeText={setIngredientes}
        keyboardType="default"
      />

      <Button
        mode="contained"
        style={styles.Button}
        onPress={ia}
        labelStyle={styles.buttonLabel}
        contentStyle={{ justifyContent: 'center', alignItems: 'center' }}
      >
        Enviar
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 33,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333333",
  },
  Button: {
    marginTop: 40,
    padding: 10,
    width: "90%",
    height: 70,
    borderRadius: 10,
    backgroundColor: Colors.primaryButton,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  buttonLabel: {
    textAlign: 'center',
    width: '100%',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Ingresar;
