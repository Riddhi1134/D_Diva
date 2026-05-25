/* eslint-disable react/prop-types */
import React from "react";

const ImagePreviewModal = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        
        {/* Close Button */}
        <button style={styles.closeBtn} onClick={onClose}>
          ✖
        </button>

        {/* Large Image */}
        <img
          src={image}
          alt="preview"
          style={styles.image}
        />
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  modal: {
    position: "relative",
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    width: "500px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.3)",
    animation: "fadeIn 0.3s ease",
  },

  image: {
    width: "100%",
    maxHeight: "500px",
    objectFit: "contain",
    borderRadius: "10px",
  },

  closeBtn: {
    position: "absolute",
    top: "10px",
    right: "10px",
    border: "none",
    background: "#ef4444",
    color: "#fff",
    borderRadius: "50%",
    width: "35px",
    height: "35px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },
};

export default ImagePreviewModal;