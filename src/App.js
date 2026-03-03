import React, { useState } from "react";
import Header from "./header";
import Products from "./products";
import "./App.css";

function App() {

  // Cart count state
  const [cartCount, setCartCount] = useState(0);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Products list
  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 80000,
      image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg"
    },
    {
      id: 2,
      name: "Samsung Galaxy S23",
      price: 75000,
      image: "https://m.media-amazon.com/images/I/61VfL-aiToL._SX679_.jpg"
    },
    {
      id: 3,
      name: "HP Laptop",
      price: 55000,
      image: "https://m.media-amazon.com/images/I/71TPda7cwUL._SX679_.jpg"
    },
    {
      id: 4,
      name: "Boat Headphones",
      price: 2000,
      image: "https://m.media-amazon.com/images/I/61kWB+uzR2L._SX679_.jpg"
    },
    {
      id: 5,
      name: "Smart Watch",
      price: 3000,
      image: "https://m.media-amazon.com/images/I/61y2VVWcGBL._SX679_.jpg"
    },
    {
      id: 6,
      name: "Canon Camera",
      price: 45000,
      image: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg"
    },
    {
      id: 7,
      name: "Realme Phone",
      price: 15000,
      image: "https://m.media-amazon.com/images/I/71ZDY57yTQL._SX679_.jpg"
    },
    {
      id: 8,
      name: "Dell Laptop",
      price: 60000,
      image: "https://images.pexels.com/photos/18105/pexels-photo.jpg"
    },
    {
      id: 9,
      name: "Sony Earbuds",
      price: 5000,
      image: "https://m.media-amazon.com/images/I/61SUj2aKoEL._SX679_.jpg"
    },
    {
      id: 10,
      name: "Bluetooth Speaker",
      price: 2500,
      image: "https://m.media-amazon.com/images/I/71g40mlbinL._SX679_.jpg"
    }
  ];

  // Add to cart function
  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  // Filter products based on search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header
        cartCount={cartCount}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Products
        products={filteredProducts}
        addToCart={addToCart}
      />
    </div>
  );
}

export default App;