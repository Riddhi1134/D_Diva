import React from "react";

// eslint-disable-next-line react/prop-types
const ProductSearch = ({ setSearch }) => {
  return (
    <input
      placeholder="Search products..."
      style={{
        padding: "10px",
        marginBottom: "15px",
        width: "300px",
      }}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default ProductSearch;