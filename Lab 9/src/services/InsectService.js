
import axios from 'axios';

const API_URL = 'http://localhost:3000/insects';


export const getInsects = async (filters = {}) => {
  const params = {};

  if (filters.category && filters.category !== 'Усі категорії') {
    params.category = filters.category;
  }

  if (filters.rarity && filters.rarity !== 'Будь-яка рідкість') {
    params.rarity = filters.rarity;
  }

  const response = await axios.get(API_URL, { params });

  return response.data;
};