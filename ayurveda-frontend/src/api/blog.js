import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/v1/blogs";

export const getBlogs = () => axios.get(API_URL);

export const createBlog = (data, token) =>
  axios.post(API_URL, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
