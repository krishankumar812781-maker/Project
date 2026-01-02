import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true, // ⚡ Crucial for Secure Cookies
});

// --- AUTH ---
export const checkMe = () => api.get('/auth/me');
export const login = (data) => api.post('/auth/login', data);
export const logout = () => api.post('/auth/logout');

// --- THEATER MANAGEMENT ---
export const getAllTheaters = () => api.get('/theaters');
export const addTheater = (data) => api.post('/theaters', data);
export const updateTheater = (id, data) => api.put(`/theaters/${id}`, data);
export const deleteTheater = (id) => api.delete(`/theaters/${id}`);

// --- SCREEN MANAGEMENT (⚡ Fixes AdminScreenManager error) ---
export const getAllScreens = () => api.get('/screens');
export const addScreen = (data) => api.post('/screens', data);
export const deleteScreen = (id) => api.delete(`/screens/${id}`);

// --- SEAT MANAGEMENT (⚡ For AdminSeatManager) ---
// Note: Ensure your Spring Boot @RequestMapping matches these paths
export const addSeats = (data) => api.post('/seats', data); 
export const getSeatsByScreen = (screenId) => api.get(`/seats/screen/${screenId}`);

// --- MOVIE MANAGEMENT ---
export const getAllMovies = () => api.get("/movies/getallmovies");
export const searchOmdb = (title) => api.get(`/movies/omdb/search?title=${title}`);
export const importMovie = (imdbId) => api.post(`/movies/omdb/import/${imdbId}`);

export default api;