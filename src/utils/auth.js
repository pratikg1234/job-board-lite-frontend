// Decode the middle part of the token (base64-URL → JSON)
export function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const json = decodeURIComponent(atob(base64).split('').map(c =>
            '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
        ).join(''));
        return JSON.parse(json);
    } catch (e) {
        return null;
    }
}

// Returns true if token is expired (now ≥ exp)
export function isTokenExpired(token) {
    const payload = parseJwt(token);
    if (!payload || !payload.exp) return true;
    // `exp` is in seconds since epoch
    return Date.now() >= payload.exp * 1000;
}

// Schedule automatic logout when token expires
export function scheduleAutoLogout(token, onLogout) {
    const payload = parseJwt(token);
    if (!payload || !payload.exp) return;
    const msUntilExpiry = payload.exp * 1000 - Date.now();
    if (msUntilExpiry <= 0) {
        onLogout();
    } else {
        setTimeout(onLogout, msUntilExpiry);
    }
}