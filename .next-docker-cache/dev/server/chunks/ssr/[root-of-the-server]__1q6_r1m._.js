module.exports = [
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/tty [external] (tty, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.5_@babel+core@7.29.7_@types+node@20.19.33_react-dom@19.3.0_react@19.3.0__react@19.3.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
/**
 * Page d'accueil — Server Component.
 *
 * Les données (catégories actives + produits populaires) sont récupérées
 * côté serveur : le HTML initial contient déjà le contenu réel, et le
 * premier rendu côté client ne doit plus déclencher un aller-retour API
 * (3 à 5 s d'affichage statique avant l'hydratation des données).
 *
 * Les animations GSAP du hero démarrent donc avec les données déjà
 * présentes (voir `src/features/home/hero/HeroSection.tsx`).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HomePageClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/HomePageClient.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.5_@babel+core@7.29.7_@types+node@20.19.33_react-dom@19.3.0_react@19.3.0__react@19.3.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategories$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/home/hero/HeroCategories.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategoriesList$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/home/hero/HeroCategoriesList.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$home$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/home.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$product$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/product.service.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const revalidate = 60;
async function loadHomeData() {
    try {
        const [categoriesResult, productsResult] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$home$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["homeService"].getActiveCategories(),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$product$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["productService"].getProducts({
                limit: 8
            })
        ]);
        const categoryMap = new Map();
        let categories = [];
        let error = null;
        if (categoriesResult.error) {
            error = categoriesResult.error;
        } else {
            categories = categoriesResult.data || [];
            categories.forEach((cat)=>{
                categoryMap.set(Number(cat.id), cat.name);
            });
        }
        let popularProducts = [];
        if (productsResult.error) {
            if (!error) error = productsResult.error;
        } else {
            const items = productsResult.data?.items || [];
            popularProducts = items.map((product)=>({
                    ...product,
                    category_name: categoryMap.get(product.category_id) || undefined
                }));
        }
        return {
            categories,
            popularProducts,
            error
        };
    } catch (err) {
        // Échec réseau/serveur : on rend une page cohérente (état vide + message
        // d'erreur) au lieu de laisser remonter une exception non capturée.
        console.error('Error loading home data:', err);
        return {
            categories: [],
            popularProducts: [],
            error: {
                message: 'Erreur lors du chargement des données',
                isNetworkError: false,
                isTimeout: false,
                isServerError: false,
                isClientError: false
            }
        };
    }
}
async function Page() {
    const { categories, popularProducts, error } = await loadHomeData();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HomePageClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HomePageClient"], {
        categories: categories,
        popularProducts: popularProducts,
        error: error,
        heroCategories: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategoriesList$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HeroCategoriesSkeleton"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 91,
                columnNumber: 29
            }, this),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategories$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 92,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 91,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/components/HomePageClient.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HomePageClient",
    ()=>HomePageClient
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.5_@babel+core@7.29.7_@types+node@20.19.33_react-dom@19.3.0_react@19.3.0__react@19.3.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const HomePageClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call HomePageClient() from the server but HomePageClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/HomePageClient.tsx", "HomePageClient");
}),
"[project]/src/components/HomePageClient.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HomePageClient",
    ()=>HomePageClient
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.5_@babel+core@7.29.7_@types+node@20.19.33_react-dom@19.3.0_react@19.3.0__react@19.3.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const HomePageClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call HomePageClient() from the server but HomePageClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/HomePageClient.tsx <module evaluation>", "HomePageClient");
}),
"[project]/src/components/HomePageClient.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HomePageClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/components/HomePageClient.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HomePageClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/HomePageClient.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HomePageClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/features/home/hero/HeroCategories.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroCategories
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.5_@babel+core@7.29.7_@types+node@20.19.33_react-dom@19.3.0_react@19.3.0__react@19.3.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-url.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategoriesList$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/home/hero/HeroCategoriesList.tsx [app-rsc] (ecmascript)");
;
;
;
function isApiCategory(value) {
    return typeof value === 'object' && value !== null && 'id' in value && (typeof value.id === 'string' || typeof value.id === 'number') && 'name' in value && typeof value.name === 'string' && 'slug' in value && typeof value.slug === 'string';
}
function parseCategories(payload) {
    let items;
    if (Array.isArray(payload)) {
        items = payload;
    } else if (typeof payload === 'object' && payload !== null && 'items' in payload && Array.isArray(payload.items)) {
        items = payload.items;
    } else {
        throw new Error('Unexpected active categories response shape');
    }
    const categories = items.filter(isApiCategory);
    if (categories.length !== items.length) {
        throw new Error('Active categories response contains invalid entries');
    }
    return categories;
}
async function HeroCategories() {
    let categories;
    try {
        const response = await fetch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["API_URL_SERVER"] + '/api/v1/categories/active', {
            next: {
                revalidate: 300
            }
        });
        if (!response.ok) {
            throw new Error('Active categories request failed with status ' + response.status);
        }
        categories = parseCategories(await response.json()).map((category)=>({
                id: category.id,
                name: category.name,
                slug: category.slug,
                href: '/shop?category=' + encodeURIComponent(String(category.id))
            }));
    } catch (error) {
        console.error('Error loading hero categories:', error);
        return null;
    }
    if (categories.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategoriesList$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        categories: categories,
        hasMore: categories.length > 8
    }, void 0, false, {
        fileName: "[project]/src/features/home/hero/HeroCategories.tsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/features/home/hero/HeroCategoriesList.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HeroCategoriesSkeleton",
    ()=>HeroCategoriesSkeleton,
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.5_@babel+core@7.29.7_@types+node@20.19.33_react-dom@19.3.0_react@19.3.0__react@19.3.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const HeroCategoriesSkeleton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call HeroCategoriesSkeleton() from the server but HeroCategoriesSkeleton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/features/home/hero/HeroCategoriesList.tsx", "HeroCategoriesSkeleton");
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/features/home/hero/HeroCategoriesList.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/features/home/hero/HeroCategoriesList.tsx", "default");
}),
"[project]/src/features/home/hero/HeroCategoriesList.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HeroCategoriesSkeleton",
    ()=>HeroCategoriesSkeleton,
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.5_@babel+core@7.29.7_@types+node@20.19.33_react-dom@19.3.0_react@19.3.0__react@19.3.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const HeroCategoriesSkeleton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call HeroCategoriesSkeleton() from the server but HeroCategoriesSkeleton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/features/home/hero/HeroCategoriesList.tsx <module evaluation>", "HeroCategoriesSkeleton");
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$5_$40$babel$2b$core$40$7$2e$29$2e$7_$40$types$2b$node$40$20$2e$19$2e$33_react$2d$dom$40$19$2e$3$2e$0_react$40$19$2e$3$2e$0_$5f$react$40$19$2e$3$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/features/home/hero/HeroCategoriesList.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/features/home/hero/HeroCategoriesList.tsx <module evaluation>", "default");
}),
"[project]/src/features/home/hero/HeroCategoriesList.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategoriesList$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/features/home/hero/HeroCategoriesList.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategoriesList$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/features/home/hero/HeroCategoriesList.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$home$2f$hero$2f$HeroCategoriesList$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/lib/api-url.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_URL",
    ()=>API_URL,
    "API_URL_SERVER",
    ()=>API_URL_SERVER
]);
/**
 * @file /lib/api-url.ts
 * @description Source unique de l'URL de base de l'API.
 *
 * En production, `NEXT_PUBLIC_API_URL` est obligatoire : le build échoue
 * explicitement au lieu de produire un bundle qui pointerait silencieusement
 * vers `localhost`. En développement, le backend local reste la valeur par
 * défaut.
 *
 * `API_URL_SERVER` (optionnel) permet de surcharger l'URL pour les appels
 * serveur (SSR/ISR) — utile dans Docker où `localhost` est le conteneur.
 */ const rawApiUrl = ("TURBOPACK compile-time value", "http://localhost:8000");
const rawServerApiUrl = process.env.API_URL_SERVER;
// Validation uniquement pour le build réel, pas pour typegen ou autres commandes
const isRealBuild = process.argv?.some((arg)=>arg.includes('next') && arg.includes('build'));
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
const API_URL = (rawApiUrl || 'http://localhost:8000').replace(/\/+$/, '');
const API_URL_SERVER = (rawServerApiUrl || rawApiUrl || 'http://localhost:8000').replace(/\/+$/, '');
}),
"[project]/src/lib/error-handler.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApiErrorHandler",
    ()=>ApiErrorHandler,
    "handleApiError",
    ()=>handleApiError,
    "isAxiosError",
    ()=>isAxiosError,
    "safeApiCall",
    ()=>safeApiCall
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/axios@1.20.0/node_modules/axios/lib/axios.js [app-rsc] (ecmascript)");
;
class ApiErrorHandler {
    static isAxiosError(error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].isAxiosError(error);
    }
    static extractErrorMessage(error) {
        if (this.isAxiosError(error)) {
            // Server responded with error
            if (error.response) {
                const data = error.response.data;
                return data?.detail || data?.message || data?.error || `Server error (${error.response.status})`;
            }
            // Request was made but no response received
            if (error.request) {
                if (error.code === 'ECONNABORTED') {
                    return 'La requête a expiré. Veuillez réessayer.';
                }
                return 'Impossible de contacter le serveur. Vérifiez votre connexion.';
            }
            // Network or configuration error
            return error.message || 'Erreur de configuration de la requête';
        }
        // Non-Axios errors
        if (error instanceof Error) {
            return error.message;
        }
        return 'Une erreur inattendue est survenue.';
    }
    static classifyError(error) {
        const message = this.extractErrorMessage(error);
        if (this.isAxiosError(error)) {
            const apiError = {
                message,
                code: error.code,
                details: error.response?.data
            };
            if (error.response) {
                apiError.status = error.response.status;
                apiError.isServerError = error.response.status >= 500;
                apiError.isClientError = error.response.status >= 400 && error.response.status < 500;
            } else {
                apiError.isNetworkError = true;
                apiError.isTimeout = error.code === 'ECONNABORTED';
            }
            return apiError;
        }
        // Non-Axios errors: extract .status / .code if present
        // (api.ts interceptor adds them on the structured Error it rethrows).
        const maybeStatus = error?.status;
        const maybeCode = error?.code;
        const is4xx = typeof maybeStatus === 'number' && maybeStatus >= 400 && maybeStatus < 500;
        const is5xx = typeof maybeStatus === 'number' && maybeStatus >= 500;
        const code = typeof maybeCode === 'string' ? maybeCode : undefined;
        return {
            message,
            status: maybeStatus,
            code,
            isNetworkError: code === 'ERR_NETWORK' || code === 'NETWORK_ERROR' || code === 'ECONNABORTED',
            isTimeout: code === 'ECONNABORTED',
            isServerError: is5xx,
            isClientError: is4xx
        };
    }
    static shouldRetry(error) {
        const apiError = this.classifyError(error);
        // Retry on network errors, timeouts, and 5xx server errors
        return apiError.isNetworkError === true || apiError.isTimeout === true || apiError.isServerError === true && (apiError.status || 0) >= 500;
    }
    static isAuthError(error) {
        if (this.isAxiosError(error)) {
            return error.response?.status === 401 || error.response?.status === 403;
        }
        // api.ts interceptor adds .status to plain Error objects
        const s = error?.status;
        return s === 401 || s === 403;
    }
    /**
   * Message d'erreur dédié au parcours commande & paiement.
   * - 403 / 404 → messages distincts imposés par l'UI.
   * - timeout / réseau → « résultat inconnu » : on invite à vérifier le statut
   *   réel de la commande côté backend avant de relancer. Aucune retentative
   *   automatique d'un paiement n'est effectuée.
   *
   * @param phase 'load' (lecture commande) | 'create' | 'pay' | 'check' (vérification).
   */ static getOrderError(error, phase = 'check') {
        const classified = this.classifyError(error);
        if (classified.status === 403) {
            return "Vous n'avez pas accès à cette commande.";
        }
        if (classified.status === 404) {
            return 'Commande introuvable.';
        }
        if (classified.isTimeout || classified.isNetworkError) {
            switch(phase){
                case 'pay':
                    return 'La demande de paiement est restée sans réponse : le résultat est inconnu. ' + 'Vérifiez le statut de votre commande dans vos commandes avant de retenter.';
                case 'create':
                    return 'La création de commande est restée sans réponse : vérifiez dans vos commandes ' + "si elle a bien été enregistrée avant de réessayer.";
                case 'load':
                    return "Impossible de charger la commande : le serveur n'a pas répondu. " + 'Vérifiez votre connexion puis réessayez.';
                default:
                    return 'La vérification est restée sans réponse : le résultat du paiement est inconnu. ' + 'Vérifiez le statut de votre commande dans vos commandes.';
            }
        }
        return classified.message || 'Une erreur est survenue. Veuillez réessayer.';
    }
}
async function safeApiCall(apiCall, options) {
    const { customErrorHandler, retryCount = 0, retryDelay = 1000 } = options || {};
    let lastError;
    for(let attempt = 0; attempt <= retryCount; attempt++){
        try {
            const data = await apiCall();
            return {
                data,
                error: null
            };
        } catch (error) {
            lastError = error;
            // Don't retry on client errors (4xx) or auth errors
            if (ApiErrorHandler.isAuthError(error) || ApiErrorHandler.classifyError(error).isClientError) {
                break;
            }
            // Retry logic
            if (attempt < retryCount && ApiErrorHandler.shouldRetry(error)) {
                await new Promise((resolve)=>setTimeout(resolve, retryDelay * Math.pow(2, attempt)));
                continue;
            }
            break;
        }
    }
    const apiError = ApiErrorHandler.classifyError(lastError);
    // Apply custom error handler if provided
    if (customErrorHandler) {
        apiError.message = customErrorHandler(lastError);
    }
    // Auth errors are returned to callers — they decide how to handle navigation/tokens
    return {
        data: null,
        error: apiError
    };
}
const handleApiError = ApiErrorHandler.extractErrorMessage;
const isAxiosError = ApiErrorHandler.isAxiosError;
}),
"[project]/src/lib/imageUtils.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getApiUrl",
    ()=>getApiUrl,
    "getImageUrl",
    ()=>getImageUrl,
    "isValidUrl",
    ()=>isValidUrl
]);
/**
 * Utilitaire pour la gestion des URLs d'images
 * Utilise les variables d'environnement pour la sécurité
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-url.ts [app-rsc] (ecmascript)");
;
function getImageUrl(imageUrl) {
    if (!imageUrl) {
        return '/placeholder-image.jpg';
    }
    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
        return imageUrl;
    }
    const cleanPath = imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`;
    if (cleanPath.startsWith('/media/')) return `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["API_URL"]}${cleanPath}`;
    return `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["API_URL"]}/media${cleanPath}`;
}
function getApiUrl(endpoint) {
    return `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["API_URL"]}${endpoint}`;
}
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch  {
        return false;
    }
}
}),
"[project]/src/services/home.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "homeService",
    ()=>homeService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/axios@1.20.0/node_modules/axios/lib/axios.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/error-handler.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$imageUtils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/imageUtils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-url.ts [app-rsc] (ecmascript)");
;
;
;
;
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["API_URL_SERVER"];
const getAuthHeader = ()=>{
    if ("TURBOPACK compile-time truthy", 1) {
        return {
            headers: {
                'Content-Type': 'application/json'
            }
        };
    }
    //TURBOPACK unreachable
    ;
    const token = undefined;
};
const homeService = {
    // Récupérer les catégories actives pour la page d'accueil
    async getActiveCategories () {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["safeApiCall"])(async ()=>{
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/api/v1/categories/active`, getAuthHeader());
            // L'API retourne { items: Category[] }
            const apiCategories = response.data.items || response.data || [];
            // Transformer les catégories de l'API vers le format attendu par HomePage
            return apiCategories.map((apiCategory)=>({
                    id: apiCategory.id.toString(),
                    name: apiCategory.name,
                    icon: '🏠',
                    image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$imageUtils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getImageUrl"])(apiCategory.cover_image_url) || '/placeholder-image.jpg'
                }));
        });
    }
};
}),
"[project]/src/services/product.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "productService",
    ()=>productService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/axios@1.20.0/node_modules/axios/lib/axios.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/types/product.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/error-handler.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-url.ts [app-rsc] (ecmascript)");
;
;
;
;
// Détecte si on est côté serveur (SSR/ISR) : `window` n'existe pas
const isServer = ("TURBOPACK compile-time value", "undefined") === 'undefined';
const API_BASE_URL = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["API_URL_SERVER"] : "TURBOPACK unreachable";
const getAuthHeader = ()=>{
    if ("TURBOPACK compile-time truthy", 1) {
        return {
            headers: {
                'Content-Type': 'application/json'
            }
        };
    }
    //TURBOPACK unreachable
    ;
    const token = undefined;
};
const handleApiError = (error)=>{
    const axiosError = error;
    if (axiosError.response) {
        const { status, data } = axiosError.response;
        switch(status){
            case 400:
                // Erreur spécifique pour la suppression avec contraintes
                const constraintError = data?.detail || data?.message;
                // Gérer les codes d'erreur spécifiques
                if (constraintError === 'ProductErrorCode.DELETION_FAILED' || constraintError?.includes('DELETION_FAILED')) {
                    throw new Error('Impossible de supprimer ce produit : il est référencé par d\'autres éléments (commandes, paniers, etc.)');
                }
                if (constraintError === 'ProductErrorCode.UPDATE_FAILED' || constraintError?.includes('UPDATE_FAILED')) {
                    throw new Error('Impossible de mettre à jour ce produit : vérifiez les données et réessayez');
                }
                if (constraintError?.includes('constraint') || constraintError?.includes('foreign key') || constraintError?.includes('cannot delete') || constraintError?.includes('associated')) {
                    throw new Error('Impossible de supprimer ce produit : il est référencé par d\'autres éléments (commandes, paniers, etc.)');
                }
                throw new Error('Données invalides : ' + (constraintError || 'erreur inconnue'));
            case 401:
                throw new Error('Non autorisé. Veuillez vous reconnecter.');
            case 403:
                throw new Error('Accès interdit. Permissions insuffisantes.');
            case 404:
                throw new Error('Produit non trouvé.');
            case 409:
                throw new Error('Un produit avec ce SKU ou ce slug existe déjà.');
            case 422:
                const validationError = data.detail && Array.isArray(data.detail) ? data.detail.map((e)=>e.msg).join(', ') : 'Erreur de validation';
                throw new Error(validationError);
            default:
                const errorMessage = data?.message || data?.detail || 'Une erreur est survenue';
                throw new Error(errorMessage);
        }
    }
    throw new Error('Erreur de connexion au serveur');
};
const productService = {
    // Récupérer les produits avec pagination et filtres
    async getProducts (params, signal) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["safeApiCall"])(async ()=>{
            // Construire les paramètres de manière sécurisée
            const requestParams = {};
            if (params?.limit) {
                requestParams.limit = Math.min(params.limit, 100); // Limiter à 100 pour éviter l'erreur 422
            }
            if (params?.search) {
                requestParams.search = params.search;
            }
            if (params?.category_id) {
                requestParams.category_id = params.category_id;
            }
            if (params?.status) {
                requestParams.status = params.status;
            }
            if (params?.is_featured !== undefined && params?.is_featured !== null) {
                requestParams.is_featured = params.is_featured;
            }
            // Test: essayer avec include simple d'abord
            requestParams.include = 'category'; // Seulement la catégorie, pas les images pour le moment
            console.log('📡 Envoi de la requête produits:', {
                url: `${API_BASE_URL}/api/v1/products/`,
                params: requestParams
            });
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/api/v1/products/`, {
                ...getAuthHeader(),
                params: requestParams,
                signal
            });
            console.log('📥 Réponse reçue:', {
                status: response.status,
                data: response.data
            });
            return response.data;
        });
    },
    // Récupérer les produits actifs (pour le storefront public)
    async getActiveProducts (params) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["safeApiCall"])(async ()=>{
            try {
                // On force le filtre status=PUBLISHED si l'API ne le fait pas par défaut sur cet endpoint,
                // ou on utilise l'endpoint générique avec filtre.
                // Supposons une route dédiée ou un filtre:
                const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/api/v1/products/public`, {
                    params: {
                        ...params,
                        status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductStatus"].ACTIVE,
                        include: 'category,images' // Inclure les détails de la catégorie et les images
                    }
                });
                return response.data;
            } catch (error) {
                // Fallback on standard get if public endpoint doesn't exist yet
                const result = await this.getProducts({
                    ...params,
                    status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductStatus"].ACTIVE
                });
                if (result.error) {
                    throw result.error;
                }
                return result.data;
            }
        });
    },
    // Récupérer un produit par ID
    async getProductById (id) {
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/api/v1/products/${id}`, {
                ...getAuthHeader(),
                params: {
                    include: 'category,images'
                }
            });
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Récupérer un produit par slug
    async getProductBySlug (slug) {
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/api/v1/products/slug/${slug}`, getAuthHeader() // Auth facultatif si public ? Mieux vaut l'envoyer si dispo
            );
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Créer un nouveau produit
    async createProduct (data) {
        try {
            // Mapper les champs du frontend vers le format attendu par le backend
            const backendData = {
                name: data.name,
                slug: data.slug,
                description: data.description,
                short_description: data.short_description,
                sku: data.sku,
                price: data.price,
                compare_price: data.original_price,
                cost_price: data.wholesale_price,
                track_inventory: true,
                inventory_quantity: data.inventory_quantity,
                weight: data.weight || 0,
                status: data.status,
                category_id: data.category_id,
                meta_title: data.meta_title,
                meta_description: data.meta_description,
                pieces: data.pieces,
                popular: data.is_featured || false,
                average_rating: 0,
                review_count: 0
            };
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/api/v1/products/`, backendData, getAuthHeader());
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Mettre à jour un produit
    async updateProduct (id, data) {
        try {
            // Mapper les champs du frontend vers le format attendu par le backend
            const backendData = {
                name: data.name,
                slug: data.slug,
                description: data.description || '',
                short_description: data.short_description || '',
                sku: data.sku,
                price: Number(data.price) || 0,
                compare_price: Number(data.original_price) || 0,
                cost_price: Number(data.wholesale_price) || 0,
                track_inventory: true,
                inventory_quantity: Number(data.inventory_quantity) || 0,
                weight: Number(data.weight) || 0,
                status: data.status || 'active',
                category_id: Number(data.category_id) || 0,
                meta_title: data.meta_title || '',
                meta_description: data.meta_description || '',
                pieces: Number(data.pieces) || 0,
                popular: Boolean(data.is_featured),
                average_rating: 0,
                review_count: 0
            };
            // S'assurer que les champs requis sont présents et valides
            if (!backendData.name || !backendData.sku || !backendData.category_id) {
                throw new Error('Champs requis manquants: name, sku, category_id');
            }
            console.log('🔄 Données envoyées pour mise à jour produit:', backendData);
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].put(`${API_BASE_URL}/api/v1/products/${id}`, backendData, getAuthHeader());
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Supprimer un produit
    async deleteProduct (id) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/api/v1/products/${id}`, getAuthHeader());
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Basculer le statut d'un produit (ou changer le statut)
    async updateProductStatus (id, status) {
        try {
            // Souvent un endpoint dédié ou via update classique
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].patch(`${API_BASE_URL}/api/v1/products/${id}/status`, {
                status
            }, getAuthHeader());
            return response.data;
        } catch (error) {
            // Fallback si endpoint dédié n'existe pas
            return this.updateProduct(id, {
                status
            });
        }
    },
    // Téléverser ou remplacer une image de couverture
    async uploadCoverImage (id, file) {
        try {
            const formData = new FormData();
            formData.append('file', file);
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/api/v1/products/${id}/image`, formData, {
                headers: {
                    ...getAuthHeader().headers,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Mettre à jour une image de couverture (NEW)
    async updateProductCoverImage (id, file) {
        try {
            const formData = new FormData();
            formData.append('file', file);
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].put(`${API_BASE_URL}/api/v1/products/${id}/image`, formData, {
                headers: {
                    ...getAuthHeader().headers,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Ajouter une image à la galerie
    async uploadGalleryImage (id, file, sortOrder = 0) {
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('sort_order', sortOrder.toString());
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/api/v1/products/${id}/images`, formData, {
                headers: {
                    ...getAuthHeader().headers,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Supprimer une image de la galerie
    async deleteProductImage (productId, imageId) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/api/v1/products/${productId}/images/${imageId}`, getAuthHeader());
        } catch (error) {
            return handleApiError(error);
        }
    },
    // Récupérer les images de la galerie pour un produit
    async getProductImages (productId) {
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/api/v1/products/${productId}/images`, getAuthHeader());
            return response.data.images || [];
        } catch (error) {
            console.error('Failed to fetch product images:', error);
            return []; // Return empty array on error
        }
    },
    // Supprimer l'image de couverture d'un produit
    async deleteProductCoverImage (id) {
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$20$2e$0$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/api/v1/products/${id}/image`, getAuthHeader());
            return response.data;
        } catch (error) {
            return handleApiError(error);
        }
    }
};
}),
"[project]/src/types/product.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductStatus",
    ()=>ProductStatus
]);
var ProductStatus = /*#__PURE__*/ function(ProductStatus) {
    ProductStatus["ACTIVE"] = "active";
    ProductStatus["INACTIVE"] = "inactive";
    ProductStatus["DRAFT"] = "draft";
    ProductStatus["ARCHIVED"] = "archived";
    ProductStatus["OUT_OF_STOCK"] = "out_of_stock";
    return ProductStatus;
}({});
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1q6_r1m._.js.map