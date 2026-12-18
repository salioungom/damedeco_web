module.exports = [
"[project]/src/services/favorite.service.ts [app-ssr] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.resolve().then(() => {
        return parentImport("[project]/src/services/favorite.service.ts [app-ssr] (ecmascript)");
    });
});
}),
"[project]/src/services/order.service.ts [app-ssr] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/ssr/src_lib_authUtils_ts_0w6qhgg._.js",
  "server/chunks/ssr/src_services_order_service_ts_1ncbw-l._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/src/services/order.service.ts [app-ssr] (ecmascript)");
    });
});
}),
];