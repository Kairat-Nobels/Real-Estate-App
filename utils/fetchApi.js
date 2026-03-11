import axios from "axios";

export const baseUrl = "https://bayuut-working-api.p.rapidapi.com";

export const fetchApi = async (url) => {
  const response = await axios.get(url, {
    headers: {
      "X-RapidAPI-Key": process.env.NEXT_PUBLIC_RAPIDAPI_KEY,
      "X-RapidAPI-Host": "bayuut-working-api.p.rapidapi.com",
    },
  });

  return response.data;
};
