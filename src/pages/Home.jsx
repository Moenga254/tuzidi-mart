import { useEffect, useState } from "react";
import { 
  getProducts,
  getCategories,
  getProductsByCategory,
  getFeaturedProducts,
  getSaleProducts
} from "../services/api";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data in parallel
        const [products, cats, featured, sale] = await Promise.all([
          getProducts(),
          getCategories(),
          getFeaturedProducts(4),
          getSaleProducts(6)
        ]);
        
        setAllProducts(products);
        setDisplayedProducts(products);
        setCategories(cats);
        setFeaturedProducts(featured);
        setSaleProducts(sale);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const handleCategoryClick = async (category) => {
    setSelectedCategory(category);
    setCategoryLoading(true);

    try {
      if (category === "all") {
        setDisplayedProducts(allProducts);
      } else {
        const categoryProducts = await getProductsByCategory(category);
        setDisplayedProducts(categoryProducts);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCategoryLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">❌ {error}</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="home-header">
        <h2>Welcome to Tuzidi Mart</h2>
        <p>Discover our amazing collection of products</p>
      </div>

      {/* Category Filter Section - AT TOP */}
      <section className="category-section">
        <h3 className="section-title">🛍️ Shop by Category</h3>
        
        <div className="category-filters">
          <button
            className={`category-btn ${selectedCategory === "all" ? "active" : ""}`}
            onClick={() => handleCategoryClick("all")}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Main Products Display */}
      {selectedCategory === "all" ? (
        <>
          {/* Featured Products Section */}
          <section className="featured-section">
            <h3 className="section-title">⭐ Featured Products</h3>
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* Sale Products Section */}
          <section className="sale-section">
            <h3 className="section-title">🔥 Hot Deals</h3>
            <div className="products-grid">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* All Products Section */}
          <section className="all-products-section">
            <h3 className="section-title">All Products</h3>
            <div className="products-grid">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </>
      ) : (
        /* Category Products Display */
        <section className="category-products">
          {categoryLoading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading {selectedCategory} products...</p>
            </div>
          ) : (
            <>
              <h3 className="section-title">
                {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
              </h3>
              <div className="products-grid">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
};

export default Home;