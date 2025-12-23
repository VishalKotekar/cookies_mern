import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true
})


api.interceptors.response.use(
  res => res,
  async err => {
    const original = err.config
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true
      await api.post("/refresh")
      return api(original)
    }
    return Promise.reject(err)
  }
)

export default api
