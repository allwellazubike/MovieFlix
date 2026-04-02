import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { getCurrentUser, signOut } from "@/services/appwrite";

const Profile = () => {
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

  const handleSignOut = async () => {
    try {
      await signOut();
      setUser(null);
      router.replace("/(auth)/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading) return null;

  // not logged in
  if (!user) {
    return (
      <View className="flex-1 bg-primary justify-center items-center px-6">
        <Text className="text-white text-2xl font-bold mb-2">
          Your Profile
        </Text>
        <Text className="text-gray-400 text-center mb-8">
          Sign in to view your profile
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

  // logged in
  return (
    <View className="flex-1 bg-primary px-6 justify-center">
      <View className="items-center mb-8">
        <View className="w-20 h-20 rounded-full bg-accent justify-center items-center mb-4">
          <Text className="text-white text-3xl font-bold">
            {user.name?.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text className="text-white text-2xl font-bold">{user.name}</Text>
        <Text className="text-gray-400">{user.email}</Text>
      </View>

      <TouchableOpacity
        className="bg-dark-100 py-4 rounded-lg items-center"
        onPress={handleSignOut}
      >
        <Text className="text-red-500 font-bold text-base">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Profile;