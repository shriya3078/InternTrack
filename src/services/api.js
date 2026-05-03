import axios from "axios";

const API = "http://localhost:8080/backend/applications"; // change 'backend' if needed

export const getApplications = () => axios.get(API);

export const addApplication = (data) => axios.post(API, data);

export const deleteApplication = (id) => axios.delete(`${API}?id=${id}`);

export const updateApplication = (data) => axios.put(API, data);

export const searchApplications = (query) =>
  axios.get(`${API}?search=${query}`);