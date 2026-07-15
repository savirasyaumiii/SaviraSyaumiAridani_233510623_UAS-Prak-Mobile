// src/screens/WishlistScreen.js
// Salah satu dari 3 tab menu utama (poin #6 Navigasi).

import React from "react";
import { View, Text, FlatList, StyleSheet, Image, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useWishlist } from "../context/WishlistContext";
import { EmptyView } from "../components/StatusView";

export default function WishlistScreen() {
  const { items, removeFromWishlist } = useWishlist();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist Saya</Text>
        <Text style={styles.subtitle}>{items.length} produk disimpan</Text>
      </View>

      {items.length === 0 ? (
        <EmptyView message="Belum ada produk di wishlist. Ketuk ikon hati pada produk untuk menyimpannya." />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.rowPrice}>${item.price}</Text>
              </View>
              <Pressable onPress={() => removeFromWishlist(item.id)} hitSlop={10}>
                <Ionicons name="trash-outline" size={20} color="#DC2626" />
              </Pressable>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  title: { fontSize: 20, fontWeight: "800", color: "#111827" },
  subtitle: { fontSize: 13, color: "#6B7280", marginTop: 2 },
  listContent: { paddingHorizontal: 20, paddingBottom: 24 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  thumb: { width: 56, height: 56, borderRadius: 8, backgroundColor: "#F3F4F6" },
  rowInfo: { flex: 1, marginLeft: 12 },
  rowTitle: { fontSize: 14, fontWeight: "600", color: "#111827" },
  rowPrice: { fontSize: 13, color: "#4F46E5", marginTop: 2, fontWeight: "700" },
});
