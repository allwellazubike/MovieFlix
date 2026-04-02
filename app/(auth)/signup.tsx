import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Image,
} from "react-native";
import { router } from "expo-router";
import { signUp } from "@/services/appwrite";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";

const Signup = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await signUp(email, password, name);
      router.replace("/(tabs)");
    } catch (err) {
      setError("Something went wrong. Please try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-primary"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={images.bg}
          className="absolute w-full z-0"
          resizeMode="cover"
        />

        <View className="flex-1 px-6 justify-center min-h-screen">
          {/* logo */}
          <View className="items-center mb-10">
            <Image source={icons.logo} className="w-12 h-10 mb-6" />
            <Text className="text-white text-3xl font-bold">Create Account</Text>
            <Text className="text-light-200 text-sm mt-2 text-center">
              Sign up to start saving your favourite movies
            </Text>
          </View>

          {/* error */}
          {error && (
            <View className="bg-red-500/20 border border-red-500 rounded-xl px-4 py-3 mb-4">
              <Text className="text-red-400 text-sm">{error}</Text>
            </View>
          )}

          {/* name input */}
          <View className="mb-4">
            <Text className="text-light-200 text-sm mb-2 ml-1">Full Name</Text>
            <View className="flex-row items-center bg-[#221E38] rounded-xl px-4 border border-[#3a3560]">
              <TextInput
                className="flex-1 text-white py-4"
                placeholder="Enter your full name"
                placeholderTextColor="#a8b5db"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>
          </View>

          {/* email input */}
          <View className="mb-4">
            <Text className="text-light-200 text-sm mb-2 ml-1">Email</Text>
            <View className="flex-row items-center bg-[#221E38] rounded-xl px-4 border border-[#3a3560]">
              <TextInput
                className="flex-1 text-white py-4"
                placeholder="Enter your email"
                placeholderTextColor="#a8b5db"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* password input */}
          <View className="mb-8">
            <Text className="text-light-200 text-sm mb-2 ml-1">Password</Text>
            <View className="flex-row items-center bg-[#221E38] rounded-xl px-4 border border-[#3a3560]">
              <TextInput
                className="flex-1 text-white py-4"
                placeholder="Min. 8 characters"
                placeholderTextColor="#a8b5db"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text className="text-light-200 text-sm">
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* sign up button */}
          <TouchableOpacity
            className="bg-accent rounded-xl py-4 items-center mb-4"
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="text-white font-bold text-base">Sign Up</Text>
            )}
          </TouchableOpacity>

          {/* login link */}
          <TouchableOpacity
            className="items-center py-2"
            onPress={() => router.push("/(auth)/login")}
          >
            <Text className="text-light-200 text-sm">
              Already have an account?{" "}
              <Text className="text-accent font-semibold">Sign In</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Signup;