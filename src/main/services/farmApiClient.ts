import axios from "axios";

const FARM_API_URL = "https://backend.farmapi.xiaomaiot.com";
const FARM_TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJleHAiOjY5NjEwODI2MzIuMzk5MDU1LCJpYXQiOjE3NzcwODI2MzIuMzk5MDU3LCJpc3MiOiJ4aWFvbWEiLCJkYXRhIjp7InVzZXJfaWQiOjYxODksImxvZ2luX3RpbWUiOjE3NzcwODI2MzIuMzk5MDUwNSwidmVyc2lvbiI6Miwicm9sZSI6MiwiZ3JvdXAiOiJhaHl0In19._YWDbPQ_Rn-F9fxqBFJV3NNXK-fFjCk-0yA99onCfVA";

const farmApiClient = axios.create({
  baseURL: FARM_API_URL,
  headers: {
    "Content-Type": "application/json",
    "accept": "application/json, text/plain, */*",
    "accept-language": "es-ES,es;q=0.9",
    "token": FARM_TOKEN,
  },
});

export default farmApiClient;
