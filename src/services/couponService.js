import axios from "axios";

const API =
  "http://localhost:8000/api/coupons";

// ================= GET =================
export const getCoupons = async () => {
  const res = await axios.get(API);

  return res;
};

// ================= CREATE =================
export const createCoupon = async (
  data
) => {
  const res = await axios.post(
    API,
    data
  );

  return res;
};

// ================= UPDATE =================
export const updateCoupon = async (
  id,
  data
) => {
  const res = await axios.put(
    `${API}/${id}`,
    data
  );

  return res;
};

// ================= DELETE =================
export const deleteCoupon = async (
  id
) => {
  const res = await axios.delete(
    `${API}/${id}`
  );

  return res;
};