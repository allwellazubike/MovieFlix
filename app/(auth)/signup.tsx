import { useState } from "react";
import { View, Text, TextInput, Platform, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, ScrollView } from "react-native";
import { router } from "expo-router";
import { signUp } from "@/services/appwrite";

const Signup = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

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
       

<View className="flex-1 bg-primary px-6 justify-center">
      <Text className="text-white text-3xl font-bold mb-2">
        Create Account
      </Text>
      <Text className="text-gray-400 mb-8">
        Sign up to start saving your favourite movies
      </Text>

      {error && (
        <Text className="text-red-500 mb-4">{error}</Text>
      )}

      <TextInput
        className="bg-dark-100 text-white px-4 py-3 rounded-lg mb-4"
        placeholder="Full Name"
        placeholderTextColor="#9CA3AF"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />

      <TextInput
        className="bg-dark-100 text-white px-4 py-3 rounded-lg mb-4"
        placeholder="Email"
        placeholderTextColor="#9CA3AF"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        className="bg-dark-100 text-white px-4 py-3 rounded-lg mb-6"
        placeholder="Password"
        placeholderTextColor="#9CA3AF"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        className="bg-accent py-4 rounded-lg items-center"
        onPress={handleSignup}
      >
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text className="text-white font-bold text-base">Sign Up</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        className="mt-4 items-center"
        onPress={() => router.push("/(auth)/login")}
      >
        <Text className="text-gray-400">
          Already have an account?{" "}
          <Text className="text-accent">Sign In</Text>
        </Text>
      </TouchableOpacity>
    </View>


      </ScrollView>
    </KeyboardAvoidingView>


  );
};

export default Signup;