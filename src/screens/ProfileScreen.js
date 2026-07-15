// src/screens/ProfileScreen.js
// Salah satu dari 3 tab menu utama (poin #6 Navigasi).

import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Profil</Text>
      </View>

      <View style={styles.card}>
        {user?.image ? (
          <Image source={{ uri: user.image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Ionicons name="person" size={32} color="#9CA3AF" />
          </View>
        )}
        <Text style={styles.name}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.infoBox}>
        <InfoRow icon="mail-outline" label="Email" value={user?.email} />
        <InfoRow icon="person-outline" label="Username" value={user?.username} />
        <InfoRow icon="school-outline" label="Peran" value="Mahasiswa" />
      </View>

      <View style={styles.footer}>
        <AppButton title="Keluar" variant="danger" onPress={logout} />
      </View>
    </SafeAreaView>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={18} color="#6B7280" />
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} numberOfLines={1}>
        {value || "-"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8 },
  title: { fontSize: 20, fontWeight: "800", color: "#111827" },
  card: { alignItems: "center", paddingVertical: 24 },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: "#F3F4F6" },
  avatarPlaceholder: { alignItems: "center", justifyContent: "center" },
  name: { fontSize: 17, fontWeight: "700", color: "#111827", marginTop: 12 },
  email: { fontSize: 13, color: "#6B7280", marginTop: 2 },
  infoBox: { paddingHorizontal: 20, marginTop: 8 },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    gap: 10,
  },
  infoLabel: { fontSize: 13, color: "#6B7280", width: 80, marginLeft: 10 },
  infoValue: { flex: 1, fontSize: 13, color: "#111827", fontWeight: "600" },
  footer: { padding: 20, marginTop: "auto" },
});
