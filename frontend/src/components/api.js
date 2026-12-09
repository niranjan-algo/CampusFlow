import axios from "axios"

const API = axios.create({
    baseURL: "https://campus-flow-535j.vercel.app",
})

export default API;