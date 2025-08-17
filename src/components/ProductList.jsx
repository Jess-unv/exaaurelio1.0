import React from "react";
import ProductCard from "./ProductCard";
import shoe1 from "../assets/products/shoe1.png";
import shoe2 from "../assets/products/shoe2.png";
import shoe3 from "../assets/products/shoe3.png";

function ProductList() {
  const products = [
    { image: shoe1, description: "New Balance Gris", price: "1200" },
    { image: shoe2, description: "New Balance Negro", price: "1350" },
    { image: shoe3, description: "Saucony Naranja", price: "1450" },
  ];

  return (
    <section className="product-list">
      {products.map((p, i) => (
        <ProductCard
          key={i}
          image={p.image}
          description={p.description}
          price={p.price}
        />
      ))}
    </section>
  );
}

export default ProductList;
