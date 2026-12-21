const DOMAIN = 'groupsync.free.beeceptor.com'

const PROTOCOLS = {
    WSS: "wss://",
    HTTPS: "https://",
}

export const BASE_URLS = {
    WSS: PROTOCOLS.WSS + DOMAIN,
    HTTPS: PROTOCOLS.HTTPS + DOMAIN,
}

export const ENDPOINTS = {
    LOGIN: "/auth/login",
    ME: "/auth/me",
}
