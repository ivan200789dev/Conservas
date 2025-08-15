import { Text, View } from "react-native";
import { Colors } from "../Color";
import Botones from "../Componentes/Button";
export default function Inicio ({ navigation }: { navigation: any }) {
  return (
    <>
      <View style={{ marginTop: 50 }}>
        <Text
          style={{
            textAlign: "center",
            color: Colors.textColor,
            fontSize: 20,
            fontWeight: "800",
          }}
        >
          Conserva Smart
        </Text>
        <Text
          style={{
            textAlign: "center",
            color: Colors.textColor,
            fontSize: 35,
            marginTop: 24,
            fontWeight: "bold",
          }}
        >
          Elige una forma de empezar
        </Text>
      </View>
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          width: "100%",
          paddingBottom: 20,
          margin: "auto",
          alignContent: "center",
          alignItems: "center",
        }}
      >
        <Botones
          onpress={() => navigation.navigate('IngrText')}
          Text="Ingresar ingredientes"
          Background="Primary"
          TextColor="Black"
          Width={320}
          BorderRadius={6}
        />
        <Botones
        onpress={()=>  navigation.navigate('Camara')}
          Text="Usar la cámara"
          Background="Secondary"
          TextColor="Black"
          Width={320}
          BorderRadius={6}
          MarginTop={30}
        />
      </View>

    </>
  );
}
