import axios from "axios";

const API = "http://localhost:8000/api/dashboard";

export const getDashboardStats = () => axios.get(`${API}/stats`);

export const getDashboardCharts = () => axios.get(`${API}/charts`);

export const getTopProducts = () => axios.get(`${API}/top-products`);

export const getRecentOrders = () => axios.get(`${API}/recent-orders`);