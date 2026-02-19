import axiosClient from './axiosClient';

const PRODUCT_BASE_URL = '/api/product';

export const productApi = {
  getAll: () => {
    return axiosClient.get(PRODUCT_BASE_URL);
  },

  getById: (id) => {
    return axiosClient.get(`${PRODUCT_BASE_URL}/${id}`);
  },

  create: (product) => {
    return axiosClient.post(PRODUCT_BASE_URL, product);
  },

  update: (id, product) => {
    return axiosClient.put(`${PRODUCT_BASE_URL}/${id}`, product);
  },

  delete: (id) => {
    return axiosClient.delete(`${PRODUCT_BASE_URL}/${id}`);
  },
};

export default productApi;
