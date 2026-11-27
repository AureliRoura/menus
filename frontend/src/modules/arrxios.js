//path: src/modules/arrixos.js

import axios from 'axios';
import { useUserStore } from '@/stores/userStore';

const instance = axios.create({
  baseURL: window.location.origin+import.meta.env.VITE_API_RELATIVE_PATH,
});

instance.interceptors.request.use((request) => {
  try {
    const userStore = useUserStore();
    if (userStore.authentication) {
      request.headers['authorization'] = userStore.authentication;
    }
  } catch (e) {
    // Pinia not initialized yet, skip adding auth header
  }
  return request;
});

instance.interceptors.response.use((response) => {
  try {
    const userStore = useUserStore();
    const authenticate = response.headers['authorization'];
    if (authenticate) {
      userStore.setAuthentication(authenticate);
      localStorage.setItem('MenuAuthentication', authenticate);
    }
  } catch (e) {
    // Pinia not initialized yet, skip updating store
  }
  return response;
});

export default instance;
