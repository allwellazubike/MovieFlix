import { View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { useEffect, useState, useCallback } from "react";
import { getCurrentUser, getSavedMovies } from "@/services/appwrite";
import { icons } from "@/constants/icons";

const Saved = () => {
  const [user, setUser] = useState<null | any>(null);
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

useFocusEffect(
  useCallback(() => {
    const loadData = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);

      if (currentUser) {
        const saved = await getSavedMovies();
        setMovies(saved);
      }

      setLoading(false);
    };
    loadData();
  }, [])
);

  if (loading) {
    return (
      <View className="flex-1 bg-primary items-center justify-center">
        <ActivityIndicator size="large" color="#ab8bff" />
      </View>
    );
  }

  // not logged in
  if (!user) {
    return (
      <View className="flex-1 bg-primary">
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

  // logged in — empty state
  if (movies.length === 0) {
    return (
      <View className="flex-1 bg-primary px-5">
        <View className="mt-16 mb-6">
          <Text className="text-white text-2xl font-bold">Saved Movies</Text>
          <Text className="text-light-200 text-sm mt-1">Your personal watchlist</Text>
        </View>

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
          <Text className="text-light-200 text-sm text-center mb-6">
            Tap the save icon on any movie to add it here
          </Text>
          <TouchableOpacity
            className="bg-accent rounded-xl py-3 px-8"
            onPress={() => router.push("/(tabs)")}
          >
            <Text className="text-white font-semibold">Browse Movies</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // logged in — has saved movies
  return (
    <View className="flex-1 bg-primary px-5">
      <View className="mt-16 mb-6">
        <Text className="text-white text-2xl font-bold">Saved Movies</Text>
        <Text className="text-light-200 text-sm mt-1">
          {movies.length} {movies.length === 1 ? 'movie' : 'movies'} in your watchlist
        </Text>
      </View>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.$id}
        numColumns={3}
        columnWrapperStyle={{ gap: 12, marginBottom: 12 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-1"
            onPress={() => router.push(`/movies/${item.movie_id}`)}
          >
            <Image
              source={{
                uri: item.poster_path
                  ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                  : 'https://placehold.co/200x300/1a1a2e/ab8bff?text=No+Image'
              }}
              className="w-full h-40 rounded-xl"
              resizeMode="cover"
            />
            <Text
              className="text-white text-xs mt-1 font-medium"
              numberOfLines={1}
            >
              {item.title}
            </Text>
            <View className="flex-row items-center gap-x-1 mt-0.5">
              <Image
                source={icons.star}
                className="size-3"
              />
              <Text className="text-light-200 text-xs">
                {Math.round(item.vote_average * 10) / 10}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Saved;