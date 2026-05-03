// =============================================
// Controller: AppController — Contrôleur principal
// Initialise les modèles, vues et gère la logique globale
// =============================================

class AppController {
    constructor() {
        // Models
        this.cartModel = new CartModel();
        this.authModel = new AuthModel();

        // Views
        this.cartView = new CartView(this.cartModel);
        this.navView = new NavView(this.authModel);

        this.init();
    }

    init() {
        this.cartView.updateBadge();
        this.navView.updateNavbar();
        this.navView.initHamburger();
        this.injectStyles();

        // Charger la page panier si on est dessus
        if (document.getElementById('cart-items-container')) {
            this.cartView.renderCart();
            this.bindCartEvents();
        }
    }

    // ---- Actions globales ----
    addToCart(carData) {
        const added = this.cartModel.addItem(carData);
        this.cartView.updateBadge();
        if (added) {
            this.cartView.showNotification('Véhicule ajouté au panier !', 'success');
        } else {
            this.cartView.showNotification('Ce véhicule est déjà dans votre panier', 'info');
        }
    }

    removeFromCart(carId) {
        this.cartModel.removeItem(carId);
        this.cartView.updateBadge();
        this.cartView.renderCart();
        this.bindCartEvents();
    }

    goToCheckout() {
        if (this.cartModel.items.length === 0) {
            this.cartView.showNotification('Votre panier est vide', 'info');
            return;
        }
        window.location.href = 'paiement.html';
    }

    bindCartEvents() {
        document.querySelectorAll('[data-remove-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.removeFromCart(btn.dataset.removeId);
            });
        });
    }

    injectStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn { from { transform: translateX(400px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
            @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(400px); opacity: 0; } }
            .cart-badge { background: #e74c3c; color: white; border-radius: 50%; padding: 2px 7px; font-size: 0.75rem; font-weight: 600; margin-left: 5px; }
            .cart-item-options { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
            .cart-options-label { font-size: 0.8rem; color: #888; font-weight: 600; margin-right: 4px; }
            .cart-option-tag { background: linear-gradient(135deg, #fdf8ed, #f5ecd3); color: #8B6914; font-size: 0.75rem; padding: 3px 10px; border-radius: 20px; font-weight: 500; border: 1px solid #e8d9a0; }
            .cart-base-price { font-size: 0.75rem; color: #999; text-decoration: line-through; display: block; margin-top: 2px; }
        `;
        document.head.appendChild(style);
    }
}

// ---- Initialisation globale ----
let app, auth, cart;
document.addEventListener('DOMContentLoaded', () => {
    app = new AppController();
    auth = app.authModel;
    cart = app.cartModel;
});

// Fonctions globales (compatibilite avec les pages HTML existantes)
function addToCart(carData) { app.addToCart(carData); }
function goToCheckout() { app.goToCheckout(); }
