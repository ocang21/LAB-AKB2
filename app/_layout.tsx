import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    // Static Fonts
    "DancingScript-Bold": require("../assets/fonts/DancingScript-Bold.ttf"),
    "NotoSerif_Condensed-Black": require("../assets/fonts/NotoSerif_Condensed-Black.ttf"),
    "Oswald-Regular": require("../assets/fonts/Oswald-Regular.ttf"),
    "Raleway-Black": require("../assets/fonts/Raleway-Black.ttf"),
    "SmoochSans-Black": require("../assets/fonts/SmoochSans-Black.ttf"),

    // Variable Fonts
    "BitcountPropSingle-VariableFont": require("../assets/fonts/BitcountPropSingle-VariableFont_CRSV,ELSH,ELXP,slnt,wght.ttf"),
    "IntelOneMono-Italic-VariableFont": require("../assets/fonts/IntelOneMono-Italic-VariableFont_wght.ttf"),
    "OpenSans-Italic-VariableFont": require("../assets/fonts/OpenSans-Italic-VariableFont_wdth,wght.ttf"),
    "PlaywriteHU-VariableFont": require("../assets/fonts/PlaywriteHU-VariableFont_wght.ttf"),
    "Roboto-Italic-VariableFont": require("../assets/fonts/Roboto-Italic-VariableFont_wdth,wght.ttf"),
  });

  useEffect(() => {
    if (loaded && !error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return <Stack  screenOptions={{ 
    headerShown: false 
  }} />;
}
 