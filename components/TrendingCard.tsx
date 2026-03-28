

// import { Image, Text, TouchableOpacity, View } from 'react-native';
// import React from 'react';
// import { Link } from "expo-router";
// import MaskedView from '@react-native-masked-view/masked-view';
// import { images } from '@/constants/images';

// const TrendingCard = ({ movie: { movie_id, title, poster_url, vote_average }, index }: TrendingCardProps) => {

//   const rankColors = ['#ab8bff', '#6c4ed4', '#3C3489'];
//   const borderColors = ['rgba(171,139,255,0.55)', 'rgba(108,78,212,0.3)', 'rgba(60,52,137,0.2)'];
//   const rankSizes = [72, 64, 56];
//   const cardSizes = [
//     { width: 120, height: 175 },
//     { width: 105, height: 155 },
//     { width: 92,  height: 138 },
//   ];

//   const size = cardSizes[index] ?? cardSizes[2];

//   return (
//     <Link href={`/movies/${movie_id}`} asChild>
//       <TouchableOpacity
//         activeOpacity={0.85}
//         style={{ 
//           width: size.width, 
//           marginRight: index < 2 ? 10 : 0,
//           marginLeft: index === 0 ? 1 : 0,
//           marginBottom: index === 0 ? 10 : 0,
//           alignSelf: 'flex-end',
//         }}
//       >
//         {/* Poster */}
//         <View style={{ 
//           width: size.width, 
//           height: size.height, 
//           borderRadius: 16, 
//           overflow: 'hidden',
//           position: 'relative'
//         }}>
//           <Image
//             source={{ uri: poster_url }}
//             style={{ width: '100%', height: '100%' }}
//             resizeMode="cover"
//           />

//           {/* Dark gradient overlay */}
//           <View style={{
//             position: 'absolute',
//             bottom: 0, left: 0, right: 0,
//             height: '60%',
//             borderBottomLeftRadius: 16,
//             borderBottomRightRadius: 16,
//             // background: 'linear-gradient(to top, rgba(8,6,20,0.98), transparent)'
//           }}/>

//           {/* #1 badge — only on first card */}
//           {index === 0 && (
//             <View style={{
//               position: 'absolute',
//               top: 8, left: 8,
//               backgroundColor: 'rgba(171,139,255,0.18)',
//               borderWidth: 1,
//               borderColor: 'rgba(171,139,255,0.4)',
//               borderRadius: 20,
//               paddingHorizontal: 7,
//               paddingVertical: 2,
//             }}>
//               <Text style={{ color: '#ab8bff', fontSize: 8, fontWeight: '700', letterSpacing: 0.5 }}>#1</Text>
//             </View>
//           )}

//           {/* Rating badge */}
//           {vote_average && (
//             <View style={{
//               position: 'absolute',
//               top: 8, right: 8,
//               backgroundColor: 'rgba(10,8,24,0.85)',
//               borderRadius: 20,
//               paddingHorizontal: 7,
//               paddingVertical: 3,
//               flexDirection: 'row',
//               alignItems: 'center',
//               gap: 3,
//             }}>
//               <Text style={{ color: '#f5c518', fontSize: 9 }}>★</Text>
//               <Text style={{ color: '#f5c518', fontSize: 9, fontWeight: '700' }}>
//                 {vote_average.toFixed(1)}
//               </Text>
//             </View>
//           )}

//           {/* Glowing border */}
//           <View style={{
//             position: 'absolute',
//             inset: 0,
//             borderRadius: 16,
//             borderWidth: index === 0 ? 1.5 : 1,
//             borderColor: borderColors[index] ?? borderColors[2],
//           }}/>
//         </View>

//         {/* Title */}
//         <Text
//           numberOfLines={2}
//           style={{
//             color: '#fff',
//             fontSize: 10,
//             fontWeight: '700',
//             marginTop: 6,
//             paddingHorizontal: 2,
//             lineHeight: 13,
//           }}
//         >
//           {title}
//         </Text>

//         {/* Giant rank number */}
//         <View style={{ position: 'absolute', bottom: -10, left: -8, zIndex: 10 }}>
//           <MaskedView
//             maskElement={
//               <Text style={{
//                 fontSize: rankSizes[index] ?? 52,
//                 fontWeight: '900',
//                 color: 'white',
//                 lineHeight: (rankSizes[index] ?? 52) + 4,
//                 fontFamily: 'Georgia',
//               }}>
//                 {index + 1}
//               </Text>
//             }
//           >
//             <Image
//               source={images.rankingGradient}
//               style={{
//                 width: rankSizes[index] ?? 52,
//                 height: (rankSizes[index] ?? 52) + 4,
//                 opacity: index === 0 ? 1 : index === 1 ? 0.75 : 0.5,
//               }}
//               resizeMode="cover"
//             />
//           </MaskedView>
//         </View>

//       </TouchableOpacity>
//     </Link>
//   );
// };

// export default TrendingCard;



import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet, Platform } from 'react-native';
import { Link } from "expo-router";
import MaskedView from '@react-native-masked-view/masked-view';
import { images } from '@/constants/images';

interface TrendingCardProps {
  movie: { movie_id: string; title: string; poster_url: string };
  index: number;
}

const TrendingCard = ({ movie: { movie_id, title, poster_url }, index }: TrendingCardProps) => {

  const cardSizes = [{ w: 130, h: 190 }, { w: 113, h: 168 }, { w: 100, h: 148 }];
  const borderColors = ['rgba(171,139,255,0.8)', 'rgba(108,78,212,0.5)', 'rgba(60,52,137,0.3)'];
  const rankColors = ['#ab8bff', '#6c4ed4', '#3C3489'];
  const rankOpacity = [1, 0.85, 0.7];
  const borderWidths = [1.5, 1, 1];

  // #1 biggest, clear gap between each rank
  const rankSizes = [90, 62, 45];

  // Each number tucked close to its own card
  const rankOffsets = [
    { left: -18, bottom: -20 }, // #1
    { left: -12, bottom: 20 }, // #2 — closer to card 2
    { left: -8,  bottom: 45 }, // #3 — tight against card 3
  ];

  // Title pushed right enough to never overlap the number
  const titleLeftMargins = [48, 36, 26];

  const size        = cardSizes[index]       ?? cardSizes[2];
  const bColor      = borderColors[index]    ?? borderColors[2];
  const rColor      = rankColors[index]      ?? rankColors[2];
  const rOp         = rankOpacity[index]     ?? 0.5;
  const bWidth      = borderWidths[index]    ?? 1;
  const rSize       = rankSizes[index]       ?? 48;
  const offset      = rankOffsets[index]     ?? rankOffsets[2];
  const titleMargin = titleLeftMargins[index]?? 24;

  const rBoxWidth  = rSize + 20;
  const rBoxHeight = rSize + 15;

  return (
    <Link href={`/movie/${movie_id}`} asChild>
      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.cardContainer, {
          width: size.w,
          marginRight: index < 2 ? 16 : 0,
          marginBottom: index === 0 ? 14 : 0,
        }]}
      >

        {/* Poster */}
        <View style={[styles.posterContainer, {
          width: size.w,
          height: size.h,
          borderWidth: bWidth,
          borderColor: bColor,
          shadowColor: rColor,
        }]}>
          <Image
            source={{ uri: poster_url }}
            style={styles.posterImage}
            resizeMode="cover"
          />

          {/* HOT badge — only on #1 */}
          {index === 0 && (
            <View style={styles.badgeContainer}>
              <View style={styles.badgeDot} />
              <Text style={styles.badgeText}>HOT</Text>
            </View>
          )}
        </View>

        {/* Title — pushed right to clear the rank number */}
        <View style={{
          paddingTop: 10,
          paddingLeft: titleMargin,
          minHeight: 40,
          justifyContent: 'center',
        }}>
          <Text numberOfLines={2} style={styles.titleText}>
            {title}
          </Text>
        </View>

        {/* Rank number */}
        <View style={[styles.rankContainer, { left: offset.left, bottom: offset.bottom }]}>

          {/* Drop shadow layer */}
          <Text style={[styles.rankBaseText, {
            fontSize: rSize,
            width: rBoxWidth,
            height: rBoxHeight,
            color: 'rgba(0,0,0,0.6)',
            top: 4,
            left: 4,
            position: 'absolute',
          }]}>
            {index + 1}
          </Text>

          {/* Masked gradient number */}
          <MaskedView
            style={{ width: rBoxWidth, height: rBoxHeight }}
            maskElement={
              <Text style={[styles.rankBaseText, {
                fontSize: rSize,
                width: rBoxWidth,
                height: rBoxHeight,
                color: 'white',
              }]}>
                {index + 1}
              </Text>
            }
          >
            <Image
              source={images.rankingGradient}
              style={{ width: '100%', height: '100%', opacity: rOp }}
              resizeMode="cover"
            />
          </MaskedView>
        </View>

      </TouchableOpacity>
    </Link>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    alignSelf: 'flex-end',
    position: 'relative',
    paddingBottom: 12,
  },
  posterContainer: {
    borderRadius: 18,
    backgroundColor: '#1a1a1a',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
      },
      android: { elevation: 8 },
    }),
  },
  posterImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  badgeContainer: {
    position: 'absolute',
    top: 10, left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(20,15,38,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(171,139,255,0.6)',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeDot: {
    width: 6, height: 6,
    borderRadius: 3,
    backgroundColor: '#ab8bff',
    ...Platform.select({
      ios: {
        shadowColor: '#ab8bff',
        shadowOpacity: 0.8,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 0 },
      },
      android: { elevation: 3 },
    }),
  },
  badgeText: {
    color: '#ab8bff',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    includeFontPadding: false,
  },
  titleText: {
    color: '#E0E0E0',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  rankContainer: {
    position: 'absolute',
    zIndex: 20,
  },
  rankBaseText: {
    fontWeight: '900',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    letterSpacing: -2,
  },
});

export default TrendingCard;