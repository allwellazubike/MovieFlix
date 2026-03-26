// import { Tabs } from "expo-router";
// import React from "react";
// import { Text, View } from "react-native";

// const Layout = () => {
//   return (
//     <Tabs >
//         <Tabs.Screen
//         name="index"
//         options={{
//             title: "Home",
//             headerShown: false,
//         }}
//         />

//         <Tabs.Screen
//         name="saved"
//         options={{
//             title: "Saved",
//             headerShown: false
//         }}
//         />

//         <Tabs.Screen
//         name="search"
//         options={{
//             title: "Search",
//             headerShown: false,
//         }}
//         />

//         <Tabs.Screen
//         name="profile"
//         options={{
//             title: "Profile",
//             headerShown: false,
//         }}
//         />
//     </Tabs>
//   );
// };

// export default Layout;

import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

const TabIcon = ({
  name,
  focused,
  color,
}: {
  name: IconName;
  focused: boolean;
  color: string;
}) => {
  return (
    <View
      className={`items-center justify-center ${focused ? "opacity-100" : "opacity-50"}`}
    >
      <Ionicons name={name} size={24} color={color} />
    </View>
  );
};

const Layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
        //   backgroundColor: "#ffffff",
        backgroundColor: "#0f0d23",
          borderTopWidth: 0,
          borderTopColor: "#e5e7eb",
          height: 75,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: "#6366f1",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon
              name={focused ? "home" : "home-outline"}
              focused={focused}
              color={color}
            />
          ),
        }}
      />

        <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon
              name={focused ? "search" : "search-outline"}
              focused={focused}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon
              name={focused ? "bookmark" : "bookmark-outline"}
              focused={focused}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon
              name={focused ? "person" : "person-outline"}
              focused={focused}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;
