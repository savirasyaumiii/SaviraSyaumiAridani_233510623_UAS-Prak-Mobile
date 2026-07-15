// src/screens/RegisterScreen.js
// Poin #5 (Form) — mengecek kelengkapan nama, format email, panjang password.

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputField from "../components/InputField";
import AppButton from "../components/AppButton";
import { registerUser } from "../services/api";
import { validateRegisterForm } from "../utils/validation";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister() {
    const validationErrors = validateRegisterForm({
      name,
      email,
      password,
      confirmPassword,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await registerUser({ firstName: name.trim(), email: email.trim(), password });
      Alert.alert("Berhasil", "Akun berhasil dibuat, silakan masuk.", [
        { text: "OK", onPress: () => navigation.navigate("Login") },
      ]);
    } catch (err) {
      Alert.alert("Pendaftaran Gagal", err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>Buat Akun Baru</Text>
            <Text style={styles.subtitle}>
              Daftar untuk mulai berjualan di KampusMarket
            </Text>
          </View>

          <View style={styles.form}>
            <InputField
              label="Nama Lengkap"
              icon="person-outline"
              placeholder="Nama kamu"
              value={name}
              onChangeText={setName}
              error={errors.name}
              autoCapitalize="words"
            />
            <InputField
              label="Email"
              icon="mail-outline"
              placeholder="nama@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              error={errors.email}
            />
            <InputField
              label="Password"
              icon="lock-closed-outline"
              placeholder="Minimal 6 karakter"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              error={errors.password}
            />
            <InputField
              label="Konfirmasi Password"
              icon="lock-closed-outline"
              placeholder="Ulangi password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              error={errors.confirmPassword}
            />

            <AppButton title="Daftar" onPress={handleRegister} loading={submitting} />

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Sudah punya akun? </Text>
              <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
                Masuk
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, padding: 24, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 28 },
  title: { fontSize: 24, fontWeight: "800", color: "#111827" },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 8,
    textAlign: "center",
  },
  form: { width: "100%" },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  footerText: { fontSize: 13, color: "#6B7280" },
  link: { fontSize: 13, color: "#4F46E5", fontWeight: "700" },
});
