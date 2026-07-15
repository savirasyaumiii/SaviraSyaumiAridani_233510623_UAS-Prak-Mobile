// src/navigation/MainTabs.js
// Menu utama berbentuk tab di bawah layar: Home, Wishlist, Profil
// (poin #6 Navigasi). Hanya bisa diakses setelah login.

import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeStack from "./HomeStack";
import WishlistScreen from "../screens/WishlistScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { useWishlist } from "../context/WishlistContext";

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: "home",
  Wishlist: "heart",
  Profil: "person",
};

export default function MainTabs() {
  const { items } = useWishlist();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#4F46E5",
        tabBarInactiveTintColor: "#9CA3AF",
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={focused ? ICONS[route.name] : `${ICONS[route.name]}-outline`}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{ title: "Home" }} />
      <Tab.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{
          title: "Keranjang",
          tabBarBadge: items.length > 0 ? items.length : undefined,
        }}
      />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
