import axios from 'axios';

const API_URL = "http://127.0.0.1:8000/";
// const API_URL = "https://eff37e1c7765.ngrok-free.app/";

export const raiseTicket = (data, token) =>
  axios.post(`${API_URL}ticket/`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });

export const raiseEmergencyTicket = (data, token) =>
  axios.post(`${API_URL}EmergencyTicket/`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });

