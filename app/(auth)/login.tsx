import { useState } from "react";
import { View, Text, TextInput, Platform, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, ScrollView } from "react-native";
import { router } from "expo-router";
import { signIn } from "@/services/appwrite";

const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    // basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await signIn(email, password);
      router.replace("/(tabs)");
    } catch (err) {
      setError("Invalid email or password");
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
        Welcome Back
      </Text>
      <Text className="text-gray-400 mb-8">
        Sign in to access your saved movies
      </Text>

      {error && (
        <Text className="text-red-500 mb-4">{error}</Text>
      )}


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
        onPress={handleLogin}
      >
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text className="text-white font-bold text-base">Sign In</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        className="mt-4 items-center"
        onPress={() => router.push("/(auth)/signup")}
      >
        <Text className="text-gray-400">
          Don't have an account?{" "}
          <Text className="text-accent">Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>

      </ScrollView>
    </KeyboardAvoidingView>

  );
};

export default Login;