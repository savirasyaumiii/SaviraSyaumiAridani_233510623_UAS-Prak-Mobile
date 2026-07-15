// src/screens/HomeScreen.js
// Poin #3 (Lists/FlatList), #4 (State & Hooks: search + filter kategori
// dengan debounce supaya tidak lemot), #7 (Networking: status loading/
// berhasil/gagal).

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import ProductCard from "../components/ProductCard";
import { LoadingView, ErrorView, EmptyView } from "../components/StatusView";
import { fetchProducts, fetchCategories } from "../services/api";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

const DEBOUNCE_MS = 400;

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  // Debounce ketikan pencarian supaya request tidak dipanggil di setiap
  // huruf yang diketik (mencegah aplikasi lemot/macet — sesuai poin #4).
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Ambil daftar kategori sekali di awal.
  useEffect(() => {
    fetchCategories()
      .then((data) => setCategories(["all", ...data]))
      .catch(() => setCategories(["all"]));
  }, []);

  const loadProducts = useCallback(async () => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const data = await fetchProducts({
        search: debouncedSearch,
        category: selectedCategory,
      });
      setProducts(data);
      setStatus("success");
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan jaringan");
      setStatus("error");
    }
  }, [debouncedSearch, selectedCategory]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const categoryList = useMemo(() => categories, [categories]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Halo, {user?.firstName ?? "Mahasiswa"} 👋</Text>
        <Text style={styles.title}>Cari barang bekas kampusmu</Text>

        <View style={styles.searchRow}>
          <Ionicons name="search-outline" size={18} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari produk..."
            placeholderTextColor="#9CA3AF"
            value={searchInput}
            onChangeText={setSearchInput}
          />
        </View>

        <FlatList
          data={categoryList}
          horizontal
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedCategory(item)}
              style={[
                styles.categoryChip,
                selectedCategory === item && styles.categoryChipActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === item && styles.categoryTextActive,
                ]}
              >
                {item === "all" ? "Semua" : item}
              </Text>
            </Pressable>
          )}
        />
      </View>

      {status === "loading" && <LoadingView message="Memuat produk..." />}
      {status === "error" && <ErrorView message={errorMessage} onRetry={loadProducts} />}
      {status === "success" && products.length === 0 && <EmptyView />}

      {status === "success" && products.length > 0 && (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              isWishlisted={isInWishlist(item.id)}
              onToggleWishlist={() => toggleWishlist(item)}
              onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
  },
  greeting: { fontSize: 13, color: "#6B7280" },
  title: { fontSize: 20, fontWeight: "800", color: "#111827", marginTop: 2 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginTop: 14,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingLeft: 8,
    fontSize: 14,
    color: "#111827",
  },
  categoryRow: {
    paddingVertical: 14,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: "#4F46E5",
  },
  categoryText: {
    fontSize: 12,
    color: "#374151",
    textTransform: "capitalize",
  },
  categoryTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
  columnWrapper: {
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  listContent: {
    paddingBottom: 24,
  },
});
