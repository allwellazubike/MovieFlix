import { StyleSheet, Image, Text, View, TextInput } from 'react-native';
import React, { useRef, forwardRef } from 'react';
import { icons } from '@/constants/icons';

interface Props {
    placeholder: string;
    onPress?: () => void;
    value?: string; 
    onChangeText?: (text: string) => void;
}

const SearchBar = forwardRef<TextInput, Props>(({ placeholder, onPress, value, onChangeText }, ref) => {
  return (
    <View style={{ 
      flexDirection: 'row', 
      alignItems: 'center', 
      borderRadius: 999, 
      paddingHorizontal: 20, 
      paddingVertical: 16,
      backgroundColor: '#0f0d23'
    }}>
      <Image 
        source={icons.search} 
        style={{ width: 20, height: 20 }} 
        resizeMode='contain' 
        tintColor="#ab8bff" 
      />
      <TextInput 
        ref={ref}          // 👈 attach the ref
        onPressIn={onPress}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#a8b5db"
        style={{ flex: 1, marginLeft: 8, color: 'white' }}
      />
    </View>
  );
});

export default SearchBar;