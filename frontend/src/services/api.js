import axios from 'axios';

const baseURL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  'http://localhost:3000/api';

const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor de respuestas para manejo centralizado de errores HTTP
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new Error('No se pudo conectar con el servidor. Verifica que la API esté activa.')
      );
    }

    const { status, data } = error.response;
    const serverMsg = data?.message;

    if (status === 400) return Promise.reject(new Error(serverMsg || 'Datos inválidos (400).'));
    if (status === 404) return Promise.reject(new Error(serverMsg || 'Recurso no encontrado (404).'));
    if (status === 409) return Promise.reject(new Error(serverMsg || 'Conflicto de datos (409).'));
    if (status >= 500) return Promise.reject(new Error('Error interno del servidor. Intente más tarde (500).'));

    return Promise.reject(new Error(serverMsg || 'Ocurrió un error inesperado.'));
  }
);

export default api;