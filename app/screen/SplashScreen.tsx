import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import bgimage from "../assets/images/Splash.png";




// ✅ Adjust the path carefully (make sure folder is "images" and file is "Splash.png")
// import bgimage from "../assets/images/Splash.png";

// If you have a RootStackParamList in your navigation setup, uncomment & use:
// import { RootStackParamList } from "./Navigation/AppNavigation";

// type SplashScreenNavigationProp = StackNavigationProp<
//   RootStackParamList,
//   "SplashScreen"
// >;

// type Props = {
//   navigation: SplashScreenNavigationProp;
// };

const SplashScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Onboarding1"); // <-- must match the screen name in your navigator
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={bgimage}
        style={styles.background}
        resizeMode="cover"
      >
        <Text style={styles.title}>🎓 School App</Text>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A968E",
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
});

export default SplashScreen;
