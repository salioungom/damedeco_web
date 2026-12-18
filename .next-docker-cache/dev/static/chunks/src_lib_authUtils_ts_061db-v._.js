(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/authUtils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Utilitaires d'authentification
 * Fonctions pour gérer les tokens et l'état d'authentification
 */ /**
 * Récupère le token d'authentification depuis le stockage local
 * @returns Le token d'accès ou null si non trouvé
 */ __turbopack_context__.s([
    "getAuthHeaders",
    ()=>getAuthHeaders,
    "getAuthToken",
    ()=>getAuthToken,
    "isAuthenticated",
    ()=>isAuthenticated
]);
function getAuthToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        // Essayer d'abord accessToken (utilisé par AuthContext)
        let token = localStorage.getItem('accessToken');
        // Fallback sur 'token' pour compatibilité
        if (!token) {
            token = localStorage.getItem('token');
        }
        return token;
    } catch (error) {
        return null;
    }
}
function isAuthenticated() {
    const token = getAuthToken();
    return !!token;
}
function getAuthHeaders() {
    const token = getAuthToken();
    const headers = {
        'Content-Type': 'application/json'
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_lib_authUtils_ts_061db-v._.js.map