import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
});

export const getPrices = () => API.get("/prices");

export const getEvents = () => API.get("/events");

export const getChangePoint = () =>
  API.get("/change-point");

export const getSummary = () =>
  API.get("/dashboard-summary");