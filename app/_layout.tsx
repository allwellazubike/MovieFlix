import { StatusBar } from "react-native";
import "./global.css";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";
export default function RootLayout() {
  return (
  <>
  <StatusBar hidden={true}/>
  
  <Stack>
    <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
    />

    <Stack.Screen
        name="(auth)"
        options={{ headerShown: false }}
    />

    <Stack.Screen
        name="movies/[id]"
        options={{ headerShown: false }}
    />
  </Stack>
  <Toast />
  </> );
}


