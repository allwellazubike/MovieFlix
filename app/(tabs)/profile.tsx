import { View, Text, TouchableOpacity, Image } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { getCurrentUser, signOut } from "@/services/appwrite";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";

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
      <View className="flex-1 bg-primary">
        <Image
          source={images.bg}
          className="absolute w-full z-0"
          resizeMode="cover"
        />
        <View className="flex-1 justify-center items-center px-8">
          <View className="bg-[#221E38] w-20 h-20 rounded-full items-center justify-center mb-6">
            <Image
              source={icons.person}
              className="w-8 h-8"
              tintColor="#ab8bff"
            />
          </View>
          <Text className="text-white text-2xl font-bold mb-2 text-center">
            Your Profile
          </Text>
          <Text className="text-light-200 text-sm text-center mb-8 leading-5">
            Sign in to view your profile and manage your account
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

  // logged in
  return (
    <View className="flex-1 bg-primary px-5">
      {/* <Image
        source={images.bg}
        className="absolute w-full z-0"
        resizeMode="cover"
      /> */}

      {/* header */}
      <View className="mt-20 mb-8">
        <Text className="text-white text-2xl font-bold">Profile</Text>
      </View>

      {/* avatar & user info */}
      <View className="items-center mb-8">
        <View className="w-24 h-24 rounded-full bg-accent items-center justify-center mb-4">
          <Text className="text-white text-4xl font-bold">
            {user.name?.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text className="text-white text-xl font-bold">{user.name}</Text>
        <Text className="text-light-200 text-sm mt-1">{user.email}</Text>
      </View>

      {/* account info card */}
      <View className="bg-[#221E38] rounded-2xl p-5 mb-4 border border-[#3a3560]">
        <Text className="text-light-200 text-xs mb-4 uppercase tracking-widest">
          Account Info
        </Text>
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-light-200 text-sm">Name</Text>
          <Text className="text-white text-sm font-semibold">{user.name}</Text>
        </View>
        <View className="h-px bg-[#3a3560] mb-3" />
        <View className="flex-row justify-between items-center">
          <Text className="text-light-200 text-sm">Email</Text>
          <Text className="text-white text-sm font-semibold">{user.email}</Text>
        </View>
      </View>

      {/* sign out button */}
      <TouchableOpacity
        className="bg-[#221E38] border border-red-500/30 rounded-2xl py-4 items-center mt-2"
        onPress={handleSignOut}
      >
        <Text className="text-red-400 font-bold text-base">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Profile;