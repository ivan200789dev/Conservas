import { Button } from "react-native-paper";
import { Colors } from "../Color";

interface Datos {
  onpress ?: any;
  Text: string;
  Background: "Primary" | "Secondary";
  TextColor: "Black" | "White";
  BorderRadius: number;
  Width: number;
  MarginTop?: number;
  MarginLeft?: number;
  MarginRight?: number;
  MarginBottom?: number;

}

export default function Botones(props: Datos) {
  const colorBoton = () => {
    if (props.Background === "Primary") {
      return Colors.primaryButton;
    } else {
      return Colors.secondaryButton;
    }
  };
  const colorDelTexto = () => {
    if (props.TextColor === "Black") {
      return Colors.textColor;
    }
  };
  return (
    <>
      <Button
        onPress={props.onpress}
        mode="contained"
        contentStyle={{
          width: props.Width,
          borderRadius: props.BorderRadius,
        }}
        style={{
          marginTop: props.MarginTop,
          marginLeft: props.MarginLeft,
          marginBottom: props.MarginBottom,
          marginRight: props.MarginRight,
          backgroundColor: colorBoton(),
        }}
        labelStyle={{ color: colorDelTexto(), fontWeight: 'bold' }}
      >
        {props.Text}
      </Button>
    </>
  );
}
