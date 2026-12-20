const DOMAIN = 'groupsync.free.beeceptor.com'

const PROTOCOLS = {
    WSS: "wss://",
    HTTPS: "https://",
}

const BASE_URLS = {
    WSS: PROTOCOLS.WSS + DOMAIN,
    HTTPS: PROTOCOLS.HTTPS + DOMAIN,
}

const PATHS = {
    LOGIN: "/auth/login"
}

export const ENDPOINTS = {
    LOGIN: BASE_URLS.HTTPS + PATHS.LOGIN
}