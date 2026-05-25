/* eslint-disable react/prop-types */
import React, { useState } from "react";
import ImagePreviewModal from "./ImagePreviewModal";

// eslint-disable-next-line react/prop-types
const ProductTable = ({ products }) => {

  console.log(products);

  const [previewImage, setPreviewImage] = useState("");

  return (
    <>
      <table width="100%" border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Category</th>
            <th>Color</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              
              <td>
               <img
  src={`http://localhost:8000/${p.image}`}
  alt={p.productName}
  width="60"
  height="60"
  style={{
    borderRadius: "10px",
    cursor: "pointer",
    objectFit: "cover",
    border: "2px solid #ddd",
  }}
  onClick={() =>
    setPreviewImage(
      `http://localhost:8000/${p.image}`
    )
  }
/>
              </td>

              <td>{p.productName}</td>
              <td>{p.brand}</td>
              <td>{p.category}</td>
              <td>{p.color}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ImagePreviewModal
        image={previewImage}
        onClose={() => setPreviewImage("")}
      />
    </>
  );
};

export default ProductTable;