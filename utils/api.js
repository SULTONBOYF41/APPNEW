import axios from 'axios';
import { config } from '../constants/config';

const api = axios.create({ baseURL: config.apiUrl });

export const getProducts = () => api.get('/products');
export const getProductById = (id) => api.get(`/products/${id}`);