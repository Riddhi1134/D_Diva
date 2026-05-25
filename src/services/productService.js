// import axios from "axios";

// const API = "http://localhost:8000/api/products";

// // GET PRODUCTS
// export const getProducts = (params) => {
//   return axios.get(API, { params });
// };

// // CREATE PRODUCT
// export const createProduct = (data) => {
//   return axios.post(API, data, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });
// };

// // UPDATE PRODUCT
// export const updateProduct = (id, data) => {
//   return axios.put(`${API}/${id}`, data, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });
// };

// // DELETE PRODUCT
// export const deleteProduct = (id) => {
//   return axios.delete(`${API}/${id}`);
// };


import API from "./api";

export const getProducts = (params) => API.get("/products", { params });
export const createProduct = (data) => API.post("/products", data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);



