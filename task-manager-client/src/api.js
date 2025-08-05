import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:3000", // later, change to deployed backend URL
});
