import { COLORS } from '@/shared/constants/colors.ts';


const hash = (str: string) => {
	let hash = 0
	for (let i = 0; i < str.length; i++) {
		hash = str.charCodeAt(i) + ((hash << 5) - hash)
	}
	return hash
}

export const hashToColor = (str: string): string => {
	return COLORS[hash(str) % COLORS.length] || COLORS[0]
}
