import { icons } from "@/constants/icons";
import { fetchMovieDetails } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const { data: movie, loading } = useFetch(() =>
    fetchMovieDetails(id as string),
  );

  if (loading || !movie)
    return (
      <View className="bg-primary flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#ab8bff" />
      </View>
    );

  return (
    <View className="bg-primary flex-1">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <View>
          <Image
            style={{ width: "100%", height: 550 }}
            // className='w-full h-[550px]'
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            }}
            resizeMode="cover"
          />

          <View className="flex-col items-start justify-center mt-5 px-5">
            <Text className="text-white text-xl font-bold">{movie.title}</Text>
            <View className="flex-row items-center gap-x-1 mt-2">
              <Text 
              style={{ color: '#a8b5db', fontSize: 12 }}
              >
                {movie.release_date?.split("-")[0]}
              </Text>

              <Text 
              style={{ color: '#a8b5db', fontSize: 12 }}
              >
                {movie.runtime}m
              </Text>
            </View>
            <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
                <Image 
                className="size-4"
                source={icons.star}
                />
            </View>

          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default MovieDetails;

const styles = StyleSheet.create({});
