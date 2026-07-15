// src/screens/LoginScreen.js
// Poin #5 (Form) & #6 (Navigasi - gerbang sebelum menu utama).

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
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/api";
import { validateLoginForm } from "../utils/validation";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    const validationErrors = validateLoginForm({ username, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const user = await loginUser(username.trim(), password);
      login(user);
      // Tidak perlu navigate manual — AppNavigator otomatis
      // berpindah ke Main Tabs begitu isLoggedIn menjadi true.
    } catch (err) {
      Alert.alert("Login Gagal", err.message);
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
            <Text style={styles.logo}>🛍️ KampusMarket</Text>
            <Text style={styles.subtitle}>Masuk untuk mulai jual-beli barang bekas kampus</Text>
          </View>

          <View style={styles.form}>
            <InputField
              label="Username"
              icon="person-outline"
              placeholder="cth: emilys"
              value={username}
              onChangeText={setUsername}
              error={errors.username}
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

            <AppButton title="Masuk" onPress={handleLogin} loading={submitting} />

            <Text style={styles.hint}>
              Gunakan akun uji DummyJSON, contoh username "emilys" dan
              password "emilyspass".
            </Text>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Belum punya akun? </Text>
              <Text
                style={styles.link}
                onPress={() => navigation.navigate("Register")}
              >
                Daftar di sini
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
  header: { alignItems: "center", marginBottom: 32 },
  logo: { fontSize: 28, fontWeight: "800", color: "#4F46E5" },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 8,
    textAlign: "center",
  },
  form: { width: "100%" },
  hint: {
    fontSize: 11,
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 12,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  footerText: { fontSize: 13, color: "#6B7280" },
  link: { fontSize: 13, color: "#4F46E5", fontWeight: "700" },
});
