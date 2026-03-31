import { StyleSheet, Text, Image, View } from 'react-native';
import React from 'react';
import { icons } from '@/constants/icons';

const Profile = () => {
  return (
    <View className='bg-primary flex-1 px-10'>
      <View className='justify-center items-center flex-1 flex-col gap-5'>
        <Image 
        className="size-7"
        source={icons.person}/>
        <Text className='text-gray-500'>
          Profile
        </Text>
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({});