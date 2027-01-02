import axios from 'axios'
import { BASE_URLS, ENDPOINTS } from '@/shared/constants/api.ts'
import { QueryClient } from '@tanstack/react-query'

export const api = axios.create({
	baseURL: BASE_URLS.HTTPS,
	withCredentials: true,
})

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: Infinity,
			refetchOnReconnect: false,
			refetchOnMount: false,
			refetchOnWindowFocus: false,
      retry: false
		},
	},
})
// @ts-ignore
window.client = queryClient

let isRefreshing = false
let failedQueue: Array<{
	resolve: (value?: unknown) => void
	reject: (reason?: unknown) => void
}> = []

const processQueue = (error: Error | null) => {
	failedQueue.forEach((prom) => {
		if (error) {
			prom.reject(error)
		} else {
			prom.resolve()
		}
	})
	failedQueue = []
}

api.interceptors.response.use(
	(response) => response,
	async (error) => {
		const originalRequest = error.config

		if (error.response?.status === 401 && !originalRequest._retry) {
			if (isRefreshing) {
				// Queue the request until the refresh completes
				return new Promise((resolve, reject) => {
					failedQueue.push({ resolve, reject })
				})
					.then(() => {
						return api(originalRequest)
					})
					.catch((err) => Promise.reject(err))
			}

			originalRequest._retry = true
			isRefreshing = true

			try {
				await api.post(ENDPOINTS.AUTH.REFRESH, originalRequest)

				processQueue(null)
				return api(originalRequest)
			} catch (refreshError) {
				processQueue(refreshError as Error)
				// Reject on refresh error
				return Promise.reject(refreshError)
			} finally {
				isRefreshing = false
			}
		}

		return Promise.reject(error)
	}
)
