const BASE_URL = "http://localhost:8000";

export const getImageUrl = (image) => {
  if (!image) return "";

  // if full URL already
  if (image.startsWith("http")) return image;

  // remove leading slashes
  const clean = image.replace(/^\/+/, "");

  return `${BASE_URL}/uploads/products/${clean}`;
};

// export const getImageUrl = (img) => {
//   if (!img) return "";

//   // If already full URL, return as it is
//   if (img.startsWith("http")) return img;

//   // Your backend static path
//   return `http://localhost:8000/uploads/products/${img}`;
// };