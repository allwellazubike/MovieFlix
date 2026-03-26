// import { Image } from "expo-image";
import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, Image, View} from "react-native";

// interface Movie {
//   id: number;
//   poster_path: string;
//   title: string;
//   vote_average: number;
//   release_date: string;
// }

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (

    <Link href={`/movie/${id}` as any} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://placehold.co/600x400/1a1a1a/ffffff.png",
          }}
          className="w-full h-52 rounded-lg"
          contentFit="cover"
        //   style={{ width: '100%', height: 208 }} 
        />
        <Text className="text-sm text-white font-bold mt-2">{title}</Text>

        <View className="flex-row items-center justify-start gap-x-1">
            <Image 
            src={icons.star} 
            className=""
            />
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
