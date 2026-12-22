
const API_URL = process.env.REACT_APP_API_URL;

export const getProducts = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }

    const data = await response.json();

    if (data.success) {
      return data.products || [];
    }

    return [];
  } catch (error) {
    console.error('Product API Error:', error);
    return [];
  }
};
