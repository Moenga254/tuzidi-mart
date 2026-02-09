const BASE_URL = "https://fakestoreapi.com";

// ============================================
// PRODUCTS API
// ============================================

/**
 * Get all products
 * @param {number} limit - Optional limit for number of products (default: all)
 * @returns {Promise<Array>} Array of products
 */
export const getProducts = async (limit = null) => {
  const url = limit 
    ? `${BASE_URL}/products?limit=${limit}` 
    : `${BASE_URL}/products`;
  
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
};

/**
 * Get a single product by ID
 * @param {number} id - Product ID
 * @returns {Promise<Object>} Product object
 */
export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  return res.json();
};

/**
 * Get products sorted by price or name
 * @param {string} sortBy - Sort order: 'asc' or 'desc'
 * @returns {Promise<Array>} Sorted array of products
 */
export const getProductsSorted = async (sortBy = "asc") => {
  const res = await fetch(`${BASE_URL}/products?sort=${sortBy}`);
  if (!res.ok) {
    throw new Error("Failed to fetch sorted products");
  }
  return res.json();
};

/**
 * Get products with limit and sorting
 * @param {number} limit - Number of products to fetch
 * @param {string} sort - Sort order: 'asc' or 'desc'
 * @returns {Promise<Array>} Limited and sorted array of products
 */
export const getProductsLimitedSorted = async (limit = 10, sort = "asc") => {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&sort=${sort}`);
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
};

// ============================================
// CATEGORIES API
// ============================================

/**
 * Get all product categories
 * @returns {Promise<Array>} Array of category names
 */
export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }
  return res.json();
};

/**
 * Get products by category
 * @param {string} category - Category name
 * @returns {Promise<Array>} Array of products in the category
 */
export const getProductsByCategory = async (category) => {
  const res = await fetch(`${BASE_URL}/products/category/${category}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch products in category: ${category}`);
  }
  return res.json();
};

/**
 * Get limited products by category
 * @param {string} category - Category name
 * @param {number} limit - Number of products to fetch
 * @returns {Promise<Array>} Limited array of products in the category
 */
export const getProductsByCategoryLimited = async (category, limit = 5) => {
  const res = await fetch(`${BASE_URL}/products/category/${category}?limit=${limit}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch products in category: ${category}`);
  }
  return res.json();
};

// ============================================
// ADVANCED QUERIES
// ============================================

/**
 * Search products by title (client-side filtering)
 * @param {string} searchTerm - Search term
 * @returns {Promise<Array>} Filtered array of products
 */
export const searchProducts = async (searchTerm) => {
  const products = await getProducts();
  return products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

/**
 * Get products by price range (client-side filtering)
 * @param {number} minPrice - Minimum price
 * @param {number} maxPrice - Maximum price
 * @returns {Promise<Array>} Filtered array of products
 */
export const getProductsByPriceRange = async (minPrice, maxPrice) => {
  const products = await getProducts();
  return products.filter(product =>
    product.price >= minPrice && product.price <= maxPrice
  );
};

/**
 * Get products by rating (client-side filtering)
 * @param {number} minRating - Minimum rating (0-5)
 * @returns {Promise<Array>} Filtered array of products
 */
export const getProductsByRating = async (minRating) => {
  const products = await getProducts();
  return products.filter(product =>
    product.rating && product.rating.rate >= minRating
  );
};

/**
 * Get featured products (top rated)
 * @param {number} limit - Number of featured products
 * @returns {Promise<Array>} Array of top-rated products
 */
export const getFeaturedProducts = async (limit = 4) => {
  const products = await getProducts();
  return products
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, limit);
};

/**
 * Get products on sale (cheapest products)
 * @param {number} limit - Number of sale products
 * @returns {Promise<Array>} Array of cheapest products
 */
export const getSaleProducts = async (limit = 6) => {
  const products = await getProducts();
  return products
    .sort((a, b) => a.price - b.price)
    .slice(0, limit);
};

/**
 * Get all products grouped by category
 * @returns {Promise<Object>} Object with categories as keys and product arrays as values
 */
export const getProductsGroupedByCategory = async () => {
  const products = await getProducts();
  return products.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {});
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get product statistics
 * @returns {Promise<Object>} Statistics object
 */
export const getProductStats = async () => {
  const products = await getProducts();
  
  const prices = products.map(p => p.price);
  const ratings = products.filter(p => p.rating).map(p => p.rating.rate);
  
  return {
    totalProducts: products.length,
    avgPrice: (prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2),
    minPrice: Math.min(...prices).toFixed(2),
    maxPrice: Math.max(...prices).toFixed(2),
    avgRating: ratings.length > 0 
      ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
      : 'N/A',
  };
};

/**
 * Get random products
 * @param {number} count - Number of random products
 * @returns {Promise<Array>} Array of random products
 */
export const getRandomProducts = async (count = 4) => {
  const products = await getProducts();
  const shuffled = [...products].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};