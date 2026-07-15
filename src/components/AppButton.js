// src/components/AppButton.js
// Komponen tombol reusable #1 — dipakai di Login, Register, Detail Produk, dll.

import React from "react";
import { Pressable, Text, StyleSheet, ActivityIndicator } from "react-native";

export default function AppButton({
  title,
  onPress,
  variant = "primary", // "primary" | "outline" | "danger"
  loading = false,
  disabled = false,
  style,
}) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        variant === "outline" && styles.outline,
        variant === "danger" && styles.danger,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" ? "#4F46E5" : "#fff"} />
      ) : (
        <Text
          style={[
            styles.text,
            variant === "outline" && styles.textOutline,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 10,
    width: "100%",
  },
  primary: {
    backgroundColor: "#4F46E5",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#4F46E5",
  },
  danger: {
    backgroundColor: "#DC2626",
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.85,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  textOutline: {
    color: "#4F46E5",
  },
});
