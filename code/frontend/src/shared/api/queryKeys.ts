export const QUERY_KEYS = {
	AUTH_ME: 'AUTH/ME',
	PROJECTS: 'PROJECTS',
	MESSAGES: (id: string) => [`PROJECT/${id}/MESSAGES`],
	PROFILE: 'PROFILE',
	DASHBOARD: 'DASHBOARD'
} as const;
