import { View, Text, TouchableOpacity, Image } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { getCurrentUser } from "@/services/appwrite";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";

const Saved = () => {
  const [user, setUser] = useState<null | any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkUser = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setLoading(false);
    };
    checkUser();
  }, []);

  if (loading) return null;

  // not logged in
  if (!user) {
    return (
      <View className="flex-1 bg-primary">
        <Image source={images.bg} className="w-full absolute z-0" />
        <View className="flex-1 justify-center items-center px-8">
          <View className="bg-[#221E38] w-20 h-20 rounded-full items-center justify-center mb-6">
            <Image
              source={icons.save}
              className="w-8 h-8"
              tintColor="#ab8bff"
            />
          </View>
          <Text className="text-white text-2xl font-bold mb-2 text-center">
            Save Your Favourites
          </Text>
          <Text className="text-light-200 text-sm text-center mb-8 leading-5">
            Sign in to save movies and access them anytime from any device
          </Text>
          <TouchableOpacity
            className="bg-accent rounded-xl py-4 px-10 items-center"
            onPress={() => router.push("/(auth)/login")}
          >
            <Text className="text-white font-bold text-base">Sign In</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="mt-4 py-2"
            onPress={() => router.push("/(auth)/signup")}
          >
            <Text className="text-light-200 text-sm">
              New here?{" "}
              <Text className="text-accent font-semibold">Create Account</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // logged in — saved movies will go here
  return (
    <View className="flex-1 bg-primary px-5">
      {/* <Image
      style={{ position: 'absolute', width: '100%' }}
        source={images.bg}
        className="absolute w-full z-0"
        resizeMode="cover"
      /> */}
      <View className="mt-20 mb-6">
        <Text className="text-white text-2xl font-bold">Saved Movies</Text>
        <Text className="text-light-200 text-sm mt-1">
          Your personal watchlist
        </Text>
      </View>

      {/* empty state for now */}
      <View className="flex-1 justify-center items-center">
        <View className="bg-[#221E38] w-16 h-16 rounded-full items-center justify-center mb-4">
          <Image
            source={icons.save}
            className="w-6 h-6"
            tintColor="#ab8bff"
          />
        </View>
        <Text className="text-white font-bold text-lg mb-2">
          No saved movies yet
        </Text>
        <Text className="text-light-200 text-sm text-center">
          Tap the save icon on any movie to add it here
        </Text>
      </View>
    </View>
  );
};

export default Saved;