(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/services/order.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ORDER_STATUS",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$order$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ORDER_STATUS"],
    "OrderService",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$order$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["OrderService"],
    "PAYMENT_GATEWAY",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PAYMENT_GATEWAY"],
    "PAYMENT_STATUS",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$order$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PAYMENT_STATUS"],
    "default",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$order$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$order$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/services/order.service.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delivery.ts [app-client] (ecmascript)");
}),
"[project]/src/services/order.service.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ORDER_STATUS",
    ()=>ORDER_STATUS,
    "OrderService",
    ()=>OrderService,
    "PAYMENT_STATUS",
    ()=>PAYMENT_STATUS,
    "default",
    ()=>__TURBOPACK__default__export__
]);
/**
 * @file /services/order.service.ts
 * @description Service dédié à la gestion des commandes avec API v1
 * @version 1.0.0
 * @author DameDéco Team
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$stats$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/stats.service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delivery.ts [app-client] (ecmascript)");
;
;
;
;
;
const ORDER_STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    PROCESSING: 'processing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled',
    REFUNDED: 'refunded'
};
const PAYMENT_STATUS = {
    PENDING: 'pending',
    PROCESSING: 'processing',
    COMPLETED: 'completed',
    PAID: 'paid',
    FAILED: 'failed',
    CANCELLED: 'cancelled',
    EXPIRED: 'expired',
    REFUNDED: 'refunded'
};
/**
 * Enrichit une erreur levée par le service avec le statut HTTP d'origine
 * (l'intercepteur api.ts le pose sur l'erreur Axios). Permet aux appels
 * (pages success / finalize) de réagir précisément, ex. 404 = commande introuvable.
 *
 * La cause réelle n'est jamais détruite : `response.data` (vrai `detail` de
 * l'API), `config` et l'erreur source sont conservés pour diagnostiquer une
 * erreur serveur (ex. HTTP 500 sur les paiements).
 */ function withStatus(error, message) {
    const source = error;
    const out = new Error(message);
    if (error instanceof Error) out.cause = error;
    else if (source?.cause) out.cause = source.cause;
    if (typeof source?.status === 'number') out.status = source.status;
    if (source?.code) out.code = source.code;
    if (source?.response !== undefined) out.response = source.response;
    if (source?.config !== undefined) out.config = source.config;
    return out;
}
const OWNERSHIP_PAGE_SIZE = 100;
/** Garde-fou : nombre maximal de pages parcourues dans la liste du client. */ const OWNERSHIP_MAX_PAGES = 20;
/**
 * Cache d'appartenance indexé sur le jeton courant : deux comptes successifs
 * dans le même onglet n'utilisent jamais le même cache (aucune fuite de
 * propriété entre utilisateurs). Le jeton tourne → le cache est vidé.
 * Une commande nouvellement créée possède un id jamais vu : le contrôle est
 * naturellement frais pour elle.
 */ let ownershipCacheToken;
const ownershipCache = new Map();
function readAccessToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return localStorage.getItem('accessToken') || localStorage.getItem('token');
    } catch  {
        return null;
    }
}
function ownershipCacheForSession() {
    const token = readAccessToken();
    if (token !== ownershipCacheToken) {
        ownershipCache.clear();
        ownershipCacheToken = token;
    }
    return ownershipCache;
}
/** Invalide le cache (ex. après création d'une commande). */ function resetOwnershipCache() {
    ownershipCache.clear();
    ownershipCacheToken = undefined;
}
/**
 * Page de liste des commandes, avec partage des requêtes simultanées :
 * plusieurs contrôles concurrents (ex. détail de N commandes récentes) n'émettent
 * qu'une seule requête par page. La promesse est retirée dès l'arrivée de la
 * réponse → aucune donnée conservée au-delà de l'instant du partage.
 */ const ordersPageInFlight = new Map();
function fetchOrdersPage(page, limit) {
    const key = `${page}:${limit}`;
    const existing = ordersPageInFlight.get(key);
    if (existing) return existing;
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOrders"])(page, limit).finally(()=>{
        ordersPageInFlight.delete(key);
    });
    ordersPageInFlight.set(key, request);
    return request;
}
class OrderService {
    /**
   * Détermine si `orderId` appartient au client connecté en parcourant sa
   * propre liste de commandes (`GET /api/v1/orders/`), seule référence
   * disponible sans émettre `GET /api/v1/orders/{id}`.
   *
   * Parcours paginé avec arrêt dès que l'id est trouvé ; si l'API ne progresse
   * pas (`skip` ignoré) ou si le garde-fou de pages est atteint, le résultat
   * est 'unknown' : le backend reste alors juge sur la requête de détail.
   *
   * Une erreur sur la liste est propagée telle quelle : aucun détail n'est
   * demandé dans l'incertitude.
   */ static async resolveOrderOwnership(orderId) {
        const cache = ownershipCacheForSession();
        const key = String(orderId);
        const cached = cache.get(key);
        if (cached !== undefined) return cached;
        let ownership = 'foreign';
        let previousFirstId = null;
        for(let page = 0; page < OWNERSHIP_MAX_PAGES; page++){
            const batch = await fetchOrdersPage(page, OWNERSHIP_PAGE_SIZE);
            // Toutes les pages retournées sont des commandes du client : le cache
            // en profite pour servir les contrôles suivants sans nouveau parcours.
            for (const order of batch){
                if (!cache.has(String(order.id))) cache.set(String(order.id), 'owned');
            }
            if (batch.some((order)=>String(order.id) === key)) {
                ownership = 'owned';
                break;
            }
            if (batch.length < OWNERSHIP_PAGE_SIZE) {
                break;
            }
            const firstId = String(batch[0].id);
            if (firstId === previousFirstId) {
                // L'API ne progresse pas : impossible de conclure.
                ownership = 'unknown';
                break;
            }
            previousFirstId = firstId;
            if (page === OWNERSHIP_MAX_PAGES - 1) {
                // Garde-fou atteint : liste potentiellement tronquée.
                ownership = 'unknown';
            }
        }
        // Seule une absence concluante est mémorisée : un 'unknown' est revérifié.
        if (ownership !== 'unknown') cache.set(key, ownership);
        return ownership;
    }
    /**
   * Récupérer la liste des commandes du client
   */ static async getCustomerOrders(page = 0, limit = 20, status) {
        try {
            const orders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOrders"])(page, limit, status);
            return orders;
        } catch (error) {
            console.error('Erreur récupération commandes:', error);
            throw withStatus(error, 'Impossible de récupérer les commandes');
        }
    }
    /**
   * Récupérer les détails d'une commande.
   *
   * Garde d'appartenance : la commande est d'abord recherchée dans la liste
   * des commandes du client. Si elle n'y figure pas, aucune requête
   * `GET /api/v1/orders/{id}` n'est émise (le backend y répondrait 403) :
   * la même règle d'autorisation est appliquée ici, côté frontend.
   */ static async getOrderDetails(orderId) {
        let ownership;
        try {
            ownership = await OrderService.resolveOrderOwnership(orderId);
        } catch (error) {
            // Liste des commandes indisponible : rien n'est vérifié, aucun détail n'est demandé.
            console.error('Erreur détails commande:', error);
            throw withStatus(error, 'Impossible de récupérer les détails de la commande');
        }
        if (ownership === 'foreign') {
            // Aucune requête GET /api/v1/orders/{id} : le backend y répondrait 403.
            // La règle d'autorisation est donc rejouée ici, côté frontend.
            const forbidden = new Error("Vous n'avez pas accès à cette commande.");
            forbidden.status = 403;
            throw forbidden;
        }
        try {
            const order = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOrderById"])(orderId);
            return order;
        } catch (error) {
            console.error('Erreur détails commande:', error);
            throw withStatus(error, 'Impossible de récupérer les détails de la commande');
        }
    }
    /**
   * Créer une nouvelle commande à partir du panier
   * Note: La validation des données doit être faite avant l'appel à cette méthode
   */ static async createOrderFromCart(cartItems, mode, shippingAddress, paymentMethod, currency = 'FCFA') {
        try {
            const orderItems = cartItems.map((item)=>{
                if (!item.product) {
                    throw new Error(`Produit non trouvé pour l'item ${item.product_id}`);
                }
                const price = item.price_type === 'wholesale' ? item.product.wholesale_price : item.product.price;
                return {
                    product_id: item.product.id,
                    quantity: item.quantity,
                    unit_price: Number(price) || 0
                };
            });
            const orderData = {
                items: orderItems,
                currency,
                order_type: 'standard',
                mode
            };
            if (paymentMethod) {
                orderData.payment_method = paymentMethod;
            }
            if (mode === 'home_delivery' && shippingAddress) {
                orderData.shipping_address = shippingAddress;
            }
            const order = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createOrder"])(orderData);
            // Une commande fraîchement créée n'a jamais été contrôlée : on vide le
            // cache pour que son apparition dans la liste soit vue sans délai.
            resetOwnershipCache();
            // Les statistiques du tableau de bord sont recalculées à partir de la
            // liste des commandes : elle vient de changer, le cache doit suivre.
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$stats$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatsService"].clearOrdersFeedCache();
            return order;
        } catch (error) {
            throw error;
        }
    }
    /**
   * Annuler une commande du client
   */ static async cancelCustomerOrder(orderId) {
        try {
            const cancelledOrder = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelOrder"])(orderId);
            // La commande annulée ne doit plus compter comme commande en cours.
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$stats$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatsService"].clearOrdersFeedCache();
            return cancelledOrder;
        } catch (error) {
            console.error('Erreur annulation commande:', error);
            throw withStatus(error, 'Impossible d\'annuler la commande');
        }
    }
    /**
   * Confirmer la réception d'une commande livrée (action client dédiée).
   * Le statut est posé par le backend : le frontend ne modifie jamais
   * order.status directement.
   */ static async confirmDelivery(orderId) {
        try {
            const confirmedOrder = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["confirmOrderDelivery"])(orderId);
            return confirmedOrder;
        } catch (error) {
            console.error('Erreur confirmation réception:', error);
            throw withStatus(error, 'Impossible de confirmer la réception de la commande');
        }
    }
    /**
   * Modifier une commande du client
   */ static async modifyOrder(orderId, modifications) {
        try {
            // Import des utilitaires d'authentification
            const { getAuthToken, getAuthHeaders } = await __turbopack_context__.A("[project]/src/lib/authUtils.ts [app-client] (ecmascript, async loader)");
            const token = getAuthToken();
            if (!token) {
                throw new Error('Vous devez être connecté pour modifier une commande. Veuillez vous reconnecter.');
            }
            const response = await fetch(`/api/v1/orders/${orderId}/modify`, {
                method: 'PATCH',
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    items: modifications
                })
            });
            if (!response.ok) {
                const error = await response.json();
                let errorMessage = 'Impossible de modifier la commande';
                // Gestion des erreurs spécifiques du backend
                if (error.detail) {
                    if (typeof error.detail === 'string') {
                        errorMessage = error.detail;
                    } else if (error.detail.msg) {
                        errorMessage = error.detail.msg;
                    }
                } else if (error.message) {
                    errorMessage = error.message;
                }
                // Gestion spécifique de l'erreur de credentials
                if (errorMessage.includes('credentials') || errorMessage.includes('Could not validate credentials')) {
                    errorMessage = 'Votre session a expiré. Veuillez vous reconnecter.';
                }
                throw new Error(errorMessage);
            }
            const updatedOrder = await response.json();
            return updatedOrder;
        } catch (error) {
            console.error('Erreur modification commande:', error);
            // Si l'erreur est liée à l'authentification, on peut proposer la reconnexion
            if (error instanceof Error && error.message.includes('reconnecter')) {
                // Optionnellement, on pourrait déclencher une reconnexion automatique
                // Service non-React : pas de `useRouter` ni de `redirect()`. La navigation
                // reste dure et `replace` évite de laisser la page expirée dans l'historique.
                window.location.replace(window.location.origin + '/login?redirect=' + encodeURIComponent(window.location.pathname));
            }
            throw error;
        }
    }
    /**
   * Récupérer les paiements d'une commande
   */ static async getOrderPayments(orderId) {
        try {
            const payments = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOrderPayments"])(orderId);
            return payments;
        } catch (error) {
            console.error('Erreur récupération paiements:', error);
            throw withStatus(error, 'Impossible de récupérer les paiements');
        }
    }
    /**
   * Initialiser le paiement d'une commande (POST /api/v1/orders/{orderId}/pay).
   * Le backend exige order_id dans le corps. Aucun payment_method n'est envoyé :
   * c'est PayTech qui détermine le moyen de paiement réel (renseigné par IPN).
   */ static async initiatePayment(orderId, payload) {
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`/api/v1/orders/${orderId}/pay`, {
                order_id: orderId,
                ...payload || {}
            });
            return response.data;
        } catch (error) {
            console.error('Erreur initialisation paiement:', error);
            throw error;
        }
    }
    /**
   * Mettre à jour les informations de livraison d'une commande existante.
   * Utilisé lors de la reprise d'une commande sur /checkout/finalize?orderId={orderId}.
   */ static async updateOrderDelivery(orderId, mode, shippingAddress) {
        try {
            const payload = {
                mode
            };
            if (mode === 'home_delivery' && shippingAddress) {
                payload.shipping_address = {
                    first_name: shippingAddress.first_name,
                    last_name: shippingAddress.last_name,
                    email: shippingAddress.email,
                    phone: shippingAddress.phone,
                    city: shippingAddress.city,
                    address: shippingAddress.address,
                    instructions: shippingAddress.instructions
                };
            }
            const updatedOrder = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateOrderDelivery"])(orderId, payload);
            return updatedOrder;
        } catch (error) {
            console.error('Erreur mise à jour livraison:', error);
            throw withStatus(error, 'Impossible de mettre à jour les informations de livraison');
        }
    }
    /**
   * Formater le montant en devise locale.
   * Formatage centralisé dans /lib/format.ts (0 décimale, suffixe « FCFA »).
   * L'application n'utilise que la devise FCFA : `currency` est conservé pour
   * compatibilité d'appel.
   */ static formatAmount(amount, currency = 'FCFA') {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatFcfa"])(amount);
    }
    /**
   * Formater la date en français
   */ static formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('fr-SN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    /**
   * Obtenir la couleur du statut pour l'UI
   */ static getStatusColor(status) {
        switch(status){
            case 'delivered':
                return 'success';
            case 'confirmed':
            case 'processing':
            case 'shipped':
                return 'info';
            case 'pending':
                return 'warning';
            case 'cancelled':
            case 'refunded':
                return 'error';
            default:
                return 'default';
        }
    }
    /**
   * Obtenir le libellé du statut en français
   */ static getStatusLabel(status) {
        const labels = {
            'pending': 'En attente',
            // 'confirmed' est legacy uniquement : conservé pour l'affichage d'anciennes commandes.
            'confirmed': 'Confirmée',
            'processing': 'En préparation',
            'shipped': 'Expédiée',
            'delivered': 'Livrée',
            'cancelled': 'Annulée',
            // 'refunded' n'est pas déclenché par l'UI : simple compatibilité d'affichage.
            'refunded': 'Remboursée'
        };
        return labels[status] || status;
    }
    /**
   * Obtenir le libellé du statut de paiement en français
   */ static getPaymentStatusLabel(status) {
        const labels = {
            'pending': 'En attente',
            'processing': 'En traitement',
            'paid': 'Payé',
            'completed': 'Payé',
            'failed': 'Échoué',
            'cancelled': 'Annulé',
            'expired': 'Expiré',
            'refunded': 'Remboursé'
        };
        return labels[status] || status;
    }
}
const __TURBOPACK__default__export__ = OrderService;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_services_order_service_ts_1id9psw._.js.map