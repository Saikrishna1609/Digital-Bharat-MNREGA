const BASE_URL = "http://localhost:5000/api";

export const getDistricts = async () => {
  const res = await fetch(`${BASE_URL}/districts`);
  return res.json();
};
