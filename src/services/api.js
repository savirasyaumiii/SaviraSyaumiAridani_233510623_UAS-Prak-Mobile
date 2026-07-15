// src/services/api.js
// Semua komunikasi jaringan (Networking) dengan API publik DummyJSON
// dikumpulkan di satu tempat supaya mudah diuji dan digunakan ulang.

const BASE_URL = "https://dummyjson.com";

/**
 * Ambil daftar produk. Mendukung pencarian (search) dan filter kategori.
 * - Jika `search` diisi -> pakai endpoint /products/search
 * - Jika `category` diisi (bukan "all") -> pakai endpoint /products/category/:name
 * - Selain itu -> ambil semua produk
 */
export async function fetchProducts({ search = "", category = "all", limit = 30 } = {}) {
  let url = `${BASE_URL}/products?limit=${limit}`;

  if (search && search.trim().length > 0) {
    url = `${BASE_URL}/products/search?q=${encodeURIComponent(search.trim())}&limit=${limit}`;
  } else if (category && category !== "all") {
    url = `${BASE_URL}/products/category/${encodeURIComponent(category)}`;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Gagal memuat produk (status ${response.status})`);
  }
  const json = await response.json();
  return json.products ?? [];
}

/** Ambil daftar kategori produk untuk filter. */
export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error(`Gagal memuat kategori (status ${response.status})`);
  }
  const json = await response.json();
  // DummyJSON versi terbaru mengembalikan array of object {slug, name, url}
  return json.map((item) => (typeof item === "string" ? item : item.slug));
}

/** Ambil detail satu produk berdasarkan id. */
export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error(`Gagal memuat detail produk (status ${response.status})`);
  }
  return response.json();
}

/**
 * Simulasi login memakai endpoint resmi DummyJSON.
 * Gunakan akun uji dari dokumentasi DummyJSON, contoh:
 *   username: "emilys"   password: "emilyspass"
 */
export async function loginUser(username, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => null);
    throw new Error(err?.message || "Username atau password salah");
  }
  return response.json();
}

/**
 * Simulasi pendaftaran akun baru memakai endpoint /users/add.
 * Catatan: DummyJSON tidak benar-benar menyimpan data baru secara permanen,
 * endpoint ini hanya mensimulasikan response sukses seolah-olah user
 * berhasil dibuat, sesuai instruksi UAS ("simulasi login").
 */
export async function registerUser({ firstName, email, password }) {
  const response = await fetch(`${BASE_URL}/users/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstName, email, password }),
  });

  if (!response.ok) {
    throw new Error("Pendaftaran gagal, silakan coba lagi");
  }
  return response.json();
}
