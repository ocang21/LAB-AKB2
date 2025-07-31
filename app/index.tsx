import { ScrollView, Text } from "react-native";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={{ padding: 100 }}>
      <Text style={{ fontFamily: "Oswald-Regular", fontSize: 30, color: "chocolate" }}>
        m agiel gymnas syaputra
        {"\n"}105841106622
      </Text>

      <Text style={{ fontFamily: "PlaywriteHU-VariableFont", fontSize: 30, color: "red", fontWeight: "bold" }}>
        alizha nur arspandy
        {"\n"}105841106722
      </Text>

      <Text style={{ fontFamily: "Roboto-Italic-VariableFont", fontSize: 30, color: "purple", fontStyle: "italic" }}>
        yaumul furqan
        {"\n"}105841106822
      </Text>

      <Text style={{ fontFamily: "BitcountPropSingle-VariableFont", fontSize: 30, color: "orange", fontWeight: "bold" }}>
        baso hamzah
        {"\n"}105841106922
      </Text>

      <Text style={{ fontFamily: "BitcountPropSingle-VariableFont", fontSize: 30, color: "pink", fontWeight: "bold" }}>
       indah nur fauziah
        {"\n"}105841107022
      </Text>

      {/* Font BebasNeue tidak tersedia, diganti Oswald */}
      <Text style={{ fontFamily: "Oswald-Regular", fontSize: 30, color: "brown", fontWeight: "bold" }}>
        zalna nur islamiah
        {"\n"}105841107122
      </Text>

      <Text style={{ fontFamily: "PlaywriteHU-VariableFont", fontSize: 30, color: "teal", fontWeight: "bold" }}>
        syaifullah
        {"\n"}105841107222
      </Text>

      {/* Montserrat diganti Raleway */}
      <Text style={{ fontFamily: "Raleway-Black", fontSize: 30, color: "navy", fontWeight: "bold" }}>
        alpin n nasir
        {"\n"}105841107322
      </Text>

      <Text style={{ fontFamily: "NotoSerif_Condensed-Black", fontSize: 30, color: "maroon", fontWeight: "bold" }}>
        muh wahyu yudistira
        {"\n"}105841107422
      </Text>

      <Text style={{ fontFamily: "Raleway-Black", fontSize: 30, color: "gray", fontWeight: "bold" }}>
        Ahmad Fauzan
        {"\n"}105841107522
      </Text>

      <Text style={{ fontFamily: "DancingScript-Bold", fontSize: 30, color: "purple" }}>
        Dancing Script Bold Example
      </Text>

      <Text style={{ fontFamily: "IntelOneMono-Italic-VariableFont", fontSize: 30, color: "darkgreen" }}>
        IntelOneMono Italic Variable Example
      </Text>

      <Text style={{ fontFamily: "OpenSans-Italic-VariableFont", fontSize: 30, color: "darkblue" }}>
        OpenSans Italic Variable Example
      </Text>

      <Text style={{ fontFamily: "SmoochSans-Black", fontSize: 30, color: "darkred" }}>
        SmoochSans Black Example
      </Text>
    </ScrollView>
  );
}
