import {QueryClient} from "@tanstack/react-query";
import axios from "axios";
import {BASE_URLS} from "@/shared/constants/api.ts";

export const queryClient = new QueryClient();

export const api = axios.create({
  baseURL: BASE_URLS.HTTPS,
  // withCredentials: true,
});
