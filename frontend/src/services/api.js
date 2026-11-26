import axios from 'axios';

// URL Endpoint ke API PHP yang sudah berjalan di lokal Anda
const API_URL = 'http://localhost/she-eo-project/backend/api/public';

export const getProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/get_products.php`);
    return response.data.data;
  } catch (error) {
    console.error("Gagal mengambil data produk dari PHP API:", error);
    return [];
  }
};