// src/components/StatusView.js
// Komponen reusable #4 (bonus) — menampilkan status pemanggilan API
// dengan jelas: loading, error, atau kosong (poin #7 Networking).

import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "./AppButton";

export function LoadingView({ message = "Sedang memuat data..." }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#4F46E5" />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

export function ErrorView({ message = "Gagal memuat data", onRetry }) {
  return (
    <View style={styles.center}>
      <Ionicons name="cloud-offline-outline" size={40} color="#DC2626" />
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <View style={styles.retryButton}>
          <AppButton title="Coba Lagi" variant="outline" onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}

export function EmptyView({ message = "Produk tidak ditemukan" }) {
  return (
    <View style={styles.center}>
      <Ionicons name="search-outline" size={40} color="#9CA3AF" />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  message: {
    marginTop: 10,
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  retryButton: {
    marginTop: 16,
    width: 160,
  },
});
