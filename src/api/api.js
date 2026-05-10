import axios from "axios";

const API = axios.create({
    baseURL: "https://blog-platform-with-comments.onrender.com/api"
});

export default API;