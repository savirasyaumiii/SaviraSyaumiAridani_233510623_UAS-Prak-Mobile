// src/utils/validation.js
// Aturan validasi form Login & Daftar Akun (poin #5 Ketentuan Wajib).

export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

export function validateLoginForm({ username, password }) {
  const errors = {};

  if (!username || username.trim().length === 0) {
    errors.username = "Username wajib diisi";
  }

  if (!password || password.length === 0) {
    errors.password = "Password wajib diisi";
  } else if (password.length < 6) {
    errors.password = "Password minimal 6 karakter";
  }

  return errors;
}

export function validateRegisterForm({ name, email, password, confirmPassword }) {
  const errors = {};

  if (!name || name.trim().length < 3) {
    errors.name = "Nama minimal 3 karakter";
  }

  if (!email || email.trim().length === 0) {
    errors.email = "Email wajib diisi";
  } else if (!isValidEmail(email)) {
    errors.email = "Format email tidak valid";
  }

  if (!password || password.length === 0) {
    errors.password = "Password wajib diisi";
  } else if (password.length < 6) {
    errors.password = "Password minimal 6 karakter";
  }

  if (confirmPassword !== undefined && confirmPassword !== password) {
    errors.confirmPassword = "Konfirmasi password tidak cocok";
  }

  return errors;
}
