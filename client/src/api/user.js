import axios from "axios";

// Clean up the base URL (removes trailing slash if any)
const API = (import.meta.env.VITE_API || '').replace(/\/+$/, '');

export const changePassword = async (formData) => {
  try {
    const res = await axios.patch(`${API}/user`, formData, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log(error?.response?.data?.error || "Can't update password");
    throw error;
  }
};

export const loginHistory = async () => {
  try {
    const res = await axios.get(`${API}/user/logins`, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log(error?.response?.data?.error || "Can't show login history");
    throw error;
  }
};
