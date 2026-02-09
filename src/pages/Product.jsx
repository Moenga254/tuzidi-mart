import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    showToast("Product added to cart!", "success");
  };

  const handleBuyNow = () => {
    addToCart(product);
    showToast("Redirecting to cart...", "info");
    setTimeout(() => {
      navigate("/cart");
    }, 500);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading product...</p>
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

  if (!product) return null;

  return (
    <div className="product-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="product-detail">
        <div className="product-image-section">
          <img src={product.image} alt={product.title} className="product-detail-image" />
        </div>

        <div className="product-info-section">
          <h1 className="product-detail-title">{product.title}</h1>
          
          <div className="product-rating">
            {product.rating && (
              <>
                <span className="stars">
                  {"⭐".repeat(Math.round(product.rating.rate))}
                </span>
                <span className="rating-text">
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </>
            )}
          </div>

          <p className="product-category">Category: {product.category}</p>
          
          <p className="product-description">{product.description}</p>
          
          <h3 className="product-detail-price">${product.price.toFixed(2)}</h3>

          {/* Stock Status */}
          <div className="stock-status">
            <span className="in-stock">✓ In Stock</span>
          </div>

          <div className="product-actions">
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
            
            <button className="buy-now-btn" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>

          {/* Additional Info */}
          <div className="product-features">
            <p>🚚 Free shipping on orders over $50</p>
            <p>↩️ 30-day return policy</p>
            <p>⚡ Fast delivery available</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;