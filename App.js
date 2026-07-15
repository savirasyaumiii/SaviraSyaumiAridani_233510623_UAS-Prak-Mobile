// App.js
// Entry point — membungkus seluruh aplikasi dengan Context Provider
// (Auth & Wishlist) dan SafeAreaProvider.

import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "./src/context/AuthContext";
import { WishlistProvider } from "./src/context/WishlistContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <WishlistProvider>
          <StatusBar style="dark" />
          <AppNavigator />
        </WishlistProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
