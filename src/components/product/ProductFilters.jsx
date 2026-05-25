import React from "react";

// eslint-disable-next-line react/prop-types
const ProductFilters = ({ setFilters }) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      
      <select onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}>
        <option value="">All Categories</option>
        <option value="Silk Saree">Silk Saree</option>
        <option value="Cotton Saree">Cotton Saree</option>
      </select>

      <select onChange={(e) => setFilters(prev => ({ ...prev, color: e.target.value }))}>
        <option value="">All Colors</option>
        <option value="Red">Red</option>
        <option value="Blue">Blue</option>
      </select>

    </div>
  );
};

export default ProductFilters;