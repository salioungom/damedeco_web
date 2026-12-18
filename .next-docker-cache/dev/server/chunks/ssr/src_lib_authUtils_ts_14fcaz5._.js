module.exports = [
"[project]/src/lib/authUtils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
    if ("TURBOPACK compile-time truthy", 1) {
        return null;
    }
    //TURBOPACK unreachable
    ;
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
}),
];

//# sourceMappingURL=src_lib_authUtils_ts_14fcaz5._.js.map