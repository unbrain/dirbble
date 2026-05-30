import axios from 'axios';

const request = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 5000,
});

request.interceptors.response.use(
  (response) => {
    // 在发送请求之前做一些处理，例如添加认证信息
    if(response?.data?.success) {
      return response.data;
    }
    return Promise.reject(new Error(response?.data?.message || '请求失败'));
  },
  (error) => {
    // 处理请求错误
    return Promise.reject(error);
  }
);

export default request;
