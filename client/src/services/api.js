
import axios from "axios";

const API = axios.create({
  baseURL: "https://nutrition-assistant-backend-be1p.onrender.com/api/users",
});

export default API;
