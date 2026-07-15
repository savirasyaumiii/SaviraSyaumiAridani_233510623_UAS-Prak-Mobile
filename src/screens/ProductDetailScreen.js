// src/screens/ProductDetailScreen.js
// Poin #1 (Layout Flexbox halaman ke-3), #6 (Navigasi dari Home), #7 (API).

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LoadingView, ErrorView } from "../components/StatusView";
import AppButton from "../components/AppButton";
import { fetchProductById } from "../services/api";
import { useWishlist } from "../context/WishlistContext";

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");

  async function load() {
    setStatus("loading");
    try {
      const data = await fetchProductById(productId);
      setProduct(data);
      setStatus("success");
    } catch (err) {
      setErrorMessage(err.message);
      setStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, [productId]);

  if (status === "loading") return <LoadingView message="Memuat detail produk..." />;
  if (status === "error") return <ErrorView message={errorMessage} onRetry={load} />;

  const wishlisted = isInWishlist(product.id);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#111827" />
          </Pressable>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{product.title}</Text>
            <Pressable onPress={() => toggleWishlist(product)} hitSlop={8}>
              <Ionicons
                name={wishlisted ? "heart" : "heart-outline"}
                size={26}
                color={wishlisted ? "#DC2626" : "#374151"}
              />
            </Pressable>
          </View>

          <Text style={styles.category}>{product.category}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price}</Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color="#F59E0B" />
              <Text style={styles.rating}>{product.rating}</Text>
            </View>
            <Text style={styles.stock}>
              {product.stock > 0 ? `Stok: ${product.stock}` : "Stok habis"}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{product.description}</Text>

          {product.brand ? (
            <Text style={styles.meta}>Brand: {product.brand}</Text>
          ) : null}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <AppButton
          title={wishlisted ? "Hapus dari Wishlist" : "Tambah ke Wishlist"}
          variant={wishlisted ? "danger" : "primary"}
          onPress={() => toggleWishlist(product)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  scroll: { paddingBottom: 20 },
  imageWrapper: { width: "100%", aspectRatio: 1, backgroundColor: "#F3F4F6" },
  image: { width: "100%", height: "100%" },
  backButton: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 8,
  },
  body: { padding: 20 },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: { flex: 1, fontSize: 20, fontWeight: "800", color: "#111827", marginRight: 12 },
  category: { fontSize: 13, color: "#9CA3AF", marginTop: 4, textTransform: "capitalize" },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 14,
  },
  price: { fontSize: 22, fontWeight: "800", color: "#4F46E5" },
  ratingBadge: { flexDirection: "row", alignItems: "center", gap: 4 },
  rating: { fontSize: 13, color: "#374151", marginLeft: 4 },
  stock: { fontSize: 12, color: "#6B7280", marginLeft: "auto" },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#111827", marginTop: 22 },
  description: { fontSize: 14, color: "#4B5563", lineHeight: 21, marginTop: 8 },
  meta: { fontSize: 13, color: "#6B7280", marginTop: 12 },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
});
