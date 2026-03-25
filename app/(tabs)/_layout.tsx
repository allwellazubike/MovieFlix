import { Text, View, ImageBackground, StyleSheet } from 'react-native';
import React from 'react';
import { Tabs } from "expo-router";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import { Image } from "expo-image";

const _Layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false, // Hides default labels for a clean look
                tabBarStyle: {
                    backgroundColor: 'white',
                    height: 80, // Essential: gives the pill room to breathe
                    borderTopWidth: 1,
                    borderTopColor: '#f3f4f6',
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <View className="flex flex-row items-center justify-center mt-5">
                            <ImageBackground
                                source={images.highlight}
                                // We use style for dimensions to override TabBar defaults
                                // and imageStyle to ensure the actual PNG rounds properly
                                style={{
                                    flexDirection: 'row',
                                    width: 120,
                                    height: 52,
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}
                                imageStyle={{ borderRadius: 26 }}
                                className="overflow-hidden"
                            >
                                <Image
                                    source={icons.home}
                                    tintColor={focused ? "#151312" : "#666"}
                                    className="size-5 z-40"
                                />
                                <Text className="ml-2 font-bold text-[#151312]">Home</Text>
                            </ImageBackground>
                        </View>
                    )
                }}
            />

            <Tabs.Screen
                name="saved"
                options={{
                    title: 'Saved',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <Image source={icons.save} tintColor={focused ? "#151312" : "#666"} className="size-6" />
                    )
                }}
            />

            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <Image source={icons.search} tintColor={focused ? "#151312" : "#666"} className="size-6" />
                    )
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <Image source={icons.person} tintColor={focused ? "#151312" : "#666"} className="size-6" />
                    )
                }}
            />
        </Tabs>
    );
};

export default _Layout;

const styles = StyleSheet.create({});