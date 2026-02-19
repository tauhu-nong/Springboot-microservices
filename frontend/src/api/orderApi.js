import axiosClient from './axiosClient';

const ORDER_BASE_URL = '/api/orders';

export const orderApi = {
  getAll: () => {
    return axiosClient.get(ORDER_BASE_URL);
  },

  getById: (id) => {
    return axiosClient.get(`${ORDER_BASE_URL}/${id}`);
  },

  create: (order) => {
    // order: { product, price, quantity }
    return axiosClient.post(ORDER_BASE_URL, order);
  },
};

export default orderApi;
