const DOMAIN = 'localhost:3000'

const PROTOCOLS = {
	WSS: 'wss://',
	//dont forget to change to https
	HTTPS: 'https://',
}

export const BASE_URLS = {
	WSS: PROTOCOLS.WSS + DOMAIN,
	HTTPS: PROTOCOLS.HTTPS + DOMAIN,
}

export const ENDPOINTS = {
	AUTH: {
		LOGIN: '/auth/login',
		LOGOUT: '/auth/logout',
		ME: '/auth/me',
		REFRESH: '/auth/refresh',
	},
	PROJECTS: '/projects',
	DASHBOARD: '/dashboard',
	PROFILE: '/profile',
	MESSAGES: (id: string) => `project/${id}/messages`,
	TASKS: {
		CREATE: '/tasks/create',
		EDIT: '/tasks/edit',
	},
	TIMETABLE: {
		GET: "/timetable",
		CREATE: '/timetable/create',
    EDIT: (eventId: string) => `/timetable/${eventId}`,
    DELETE: (eventId: string) => `/timetable/${eventId}`,
	}
}
