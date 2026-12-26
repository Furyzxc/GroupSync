import { COLORS, REV_COLORS } from '@/shared/constants/colors.ts';


const hash = (str: string) => {
	let hash = 0
	for (let i = 0; i < str.length; i++) {
		hash = str.charCodeAt(i) + ((hash << 5) - hash)
	}
	return hash
}

export const hashToColor = (str: string) => {
	return COLORS[hash(str) % COLORS.length] || COLORS[0]
}

export const hashToRevColor = (str: string) => {
	return REV_COLORS[hash(str) % REV_COLORS.length] || REV_COLORS[0]
}
