import { icons } from "@/constants/icons";
import { fetchMovieDetails } from "@/services/api";
import useFetch from "@/services/useFetch";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { saveMovie, unsaveMovie, isMovieSaved } from "@/services/appwrite";
import Toast from "react-native-toast-message";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => {
  return (
    <View className="flex-col items-start justify-center mt-5">
      <Text className="text-light-200 font-normal text-sm">{label}</Text>
      <Text className="text-light-100 font-bold text-sm mt-2">
        {value || "N/A"}
      </Text>
    </View>
  );
};

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const { data: movie, loading } = useFetch(() =>
    fetchMovieDetails(id as string),
  );

  const [saved, setSaved] = useState<boolean>(false);
  const [saveLoading, setSaveLoading] = useState<boolean>(false);

      useEffect(() => {
  const checkSaved = async () => {
    if (movie) {
      const result = await isMovieSaved(movie.id);
      setSaved(result);
    }
  };
  checkSaved();
}, [movie]);

  if (loading || !movie)
    return (
      <View className="bg-primary flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#ab8bff" />
      </View>
    );

const handleSave = async () => {
  if (!movie) return;
  try {
    setSaveLoading(true);
    if (saved) {
      await unsaveMovie(movie.id);
      setSaved(false);
      Toast.show({
        type: 'error',
        text1: 'Removed from Saved',
        text2: `${movie.title} has been removed`,
        visibilityTime: 2000,
      });
    } else {
      await saveMovie(movie);
      setSaved(true);
      Toast.show({
        type: 'success',
        text1: 'Movie Saved! 🎬',
        text2: `${movie.title} added to your watchlist`,
        visibilityTime: 2000,
      });
    }
  } catch (error) {
    Toast.show({
      type: 'error',
      text1: 'Something went wrong',
      text2: 'Please try again',
      visibilityTime: 2000,
    });
  } finally {
    setSaveLoading(false);
  }
};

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
              <Text style={{ color: "#a8b5db", fontSize: 12 }}>
                {movie.release_date?.split("-")[0]}
              </Text>

              <Text style={{ color: "#a8b5db", fontSize: 12 }}>
                {movie.runtime}m
              </Text>
            </View>
            <View className="flex-row items-center bg-[#221E38] px-2 py-1 rounded-md gap-x-1 mt-2">
              <Image className="size-4" source={icons.star} />
              <Text className="text-white font-bold text-sm">
                {Math.round(movie?.vote_average ?? 0)} /10
              </Text>

              <Text className="text-light-200 text-sm">
                ({movie?.vote_count} votes)
              </Text>
            </View>

            <MovieInfo label="Overview" value={movie?.overview} />

            <MovieInfo
              label="Genres"
              value={
                movie?.genres?.map((g: any) => g.name).join(" - ") || "N/A"
              }
            />

            <View className="flex-row justify-between w-1/2">
              <MovieInfo
                label="Budget"
                value={`$${movie?.budget / 1_000_000} million`}
              />

              <MovieInfo
                label="Revenue"
                value={`$${Math.round(movie?.revenue / 1_000_000)} million`}
              />
            </View>

            <MovieInfo
              label="Production Companies "
              value={
                movie?.production_companies
                  ?.map((c: any) => c.name)
                  .join(" - ") || "N/A"
              }
            />
          </View>
        </View>
      </ScrollView>

<View className="absolute bottom-5 left-0 right-0 mx-5 flex-row gap-x-3 z-50">
  {/* Go Back button */}
  <TouchableOpacity
    onPress={router.back}
    className="flex-1 bg-accent rounded-lg py-3.5 flex-row items-center justify-center"
  >
    <Image
      source={icons.arrow}
      className="size-5 mr-1 mt-0.5 rotate-180"
      tintColor="#fff"
    />
    <Text className="text-white font-semibold text-base">Go Back</Text>
  </TouchableOpacity>

  {/* Save button */}
  <TouchableOpacity
  onPress={handleSave}
  className={`rounded-lg py-3.5 px-5 items-center justify-center border flex-row gap-x-2 ${
    saved 
      ? 'bg-accent border-accent' 
      : 'bg-[#221E38] border-[#3a3560]'
  }`}
>
  {saveLoading ? (
    <ActivityIndicator color="#ab8bff" size="small" />
  ) : (
    <>
      <Image
        source={icons.save}
        className="size-5"
        tintColor="#ffffff"
      />
      <Text className="text-white font-semibold text-sm">
        {saved ? 'Saved' : 'Save'}
      </Text>
    </>
  )}
</TouchableOpacity>
</View>
    </View>
  );
};

export default MovieDetails;

const styles = StyleSheet.create({});
