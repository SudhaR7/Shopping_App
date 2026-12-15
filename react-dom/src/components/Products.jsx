
import { useEffect, useState, useContext } from "react";
import { CartContext } from "./CartContext";

function Products() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { setCart } = useContext(CartContext);

  useEffect(() => {

    fetch("http://localhost:5000/api/products")

      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })

      .then(data => {
        setProducts(data);
        setLoading(false);
      })

      .catch(error => {
        setError(error.message);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <h2>Loading Products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (

    <div className="products-container">

      <h2>Our Products</h2>

      <div className="products-grid">

        {products.map(product => (

          <div className="product-card" key={product._id}>

            <img
              src={product.image}
              alt={product.title}
              className="product-image"
            />

            <h3>{product.title}</h3>

            <p className="price">
              ₹ {product.price}
            </p>

            <button
              onClick={() => setCart(prev => prev + 1)}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Products;
