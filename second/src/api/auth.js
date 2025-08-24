import axios from 'axios';

const API_URL = "http://localhost:8000/API/";
// const API_URL = "https://eff37e1c7765.ngrok-free.app/API/";

export const registerUser = (data) => axios.post(`${API_URL}register/`, data);
export const loginUser = (data) => axios.post(`${API_URL}login/`, data);
export const logoutUser = (refreshToken) => axios.post(`${API_URL}logout/`, { refresh: refreshToken });
