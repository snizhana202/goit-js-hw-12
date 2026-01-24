import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '54209854-0adaa80dd2bf4b1ccab9da3dc';
const PER_PAGE = 15;

export async function getImagesByQuery(query, page) {
  const params = {
    key: API_KEY,
    q: query,
    page,
    per_page: PER_PAGE,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  try {
    const response = await axios.get(BASE_URL, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
}

export { PER_PAGE };
