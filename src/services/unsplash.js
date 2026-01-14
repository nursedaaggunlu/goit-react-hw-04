import axios from "axios";

const ACCESS_KEY = "RZN57Yg4HnuCmHAHnr4R9b564uoijaXkRBCy3h6H3-w";

axios.defaults.baseURL = "https://api.unsplash.com";

export const fetchImages = async (query, page) => {
  const response = await axios.get("/search/photos", {
    params: {
      query,
      page,
      per_page: 12,
      client_id: ACCESS_KEY,
    },
  });
  return response.data;
};
