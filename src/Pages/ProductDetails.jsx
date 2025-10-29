import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };

    fetchProduct();
  }, [id]);

  // if (!product) return <div>Loading...</div>;

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-6"
      style={{
        backgroundImage:
          "url('https://cdn.pixabay.com/photo/2014/02/13/07/31/department-store-265135_1280.jpg')",
      }}
    >
      <div className="bg-white/80 backdrop-blur-md shadow-lg rounded-xl p-8 max-w-xl w-full text-center">
        <h2 className="text-2xl font-extrabold text-gray-800 mb-4">
          {product.title}
        </h2>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="mx-auto w-64 h-64 object-cover rounded-lg mb-4"
        />
        <p className="text-gray-700 mb-2">{product.description}</p>
        <p className="text-lg font-semibold text-green-700 mb-1">
          Price: ${product.price}
        </p>
        <p className="text-yellow-600 font-medium mb-4">
          Rating: {product.rating}
        </p>
        <button
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700  font-semibold  shadow"
          onClick={() => {
            addToCart(product);
            alert("Product added to cart!");
            navigate("/cart"); // optional: navigate to cart
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
