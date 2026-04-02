import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { getCurrentUser } from "@/services/appwrite";

const Saved = () => {
  const [user, setUser] = useState<null | object>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkUser = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setLoading(false);
    };

    checkUser();
  }, []);

  // still checking if user is logged in
  if (loading) return null;

  // not logged in
  if (!user) {
    return (
      <View className="flex-1 bg-primary justify-center items-center px-6">
        <Text className="text-white text-2xl font-bold mb-2">
          Save Your Favourites
        </Text>
        <Text className="text-gray-400 text-center mb-8">
          Sign in to save movies and access them anytime
        </Text>
        <TouchableOpacity
          className="bg-accent py-4 px-8 rounded-lg"
          onPress={() => router.push("/(auth)/login")}
        >
          <Text className="text-white font-bold text-base">Sign In</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // logged in — saved movies will go here
  return (
    <View className="flex-1 bg-primary justify-center items-center">
      <Text className="text-white text-xl">Your Saved Movies</Text>
    </View>
  );
};

export default Saved;