import API from "./api";

export const getBrands = () => API.get("/brands");
export const createBrand = (data) => API.post("/brands", data);
export const updateBrand = (id, data) => API.put(`/brands/${id}`, data);
export const deleteBrand = (id) => API.delete(`/brands/${id}`);