// =============================================
// Model: CartModel Ã¢â‚¬â€ Gestion du panier (localStorage)
// =============================================

class CartModel {
    constructor() {
        this.STORAGE_KEY = 'voitinef_cart';
        this.items = this.loadCart();
    }

    loadCart() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items));
    }

    addItem(car) {
        const existingIndex = this.items.findIndex(item => item.id === car.id);
        if (existingIndex === -1) {
            this.items.push({
                id: car.id,
                name: car.name,
                model: car.model,
                price: car.price,
                basePrice: car.basePrice || car.price,
                options: car.options || [],
                image: car.image,
                year: car.year,
                fuel: car.fuel,
                power: car.power,
                transmission: car.transmission
            });
            this.saveCart();
            return true;
        }
        return false;
    }

    removeItem(carId) {
        this.items = this.items.filter(item => item.id !== carId);
        this.saveCart();
    }

    getSubtotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }

    getFees() {
        return this.items.length > 0 ? 500 : 0;
    }

    getTax() {
        return (this.getSubtotal() + this.getFees()) * 0.20;
    }

    getTotal() {
        return this.getSubtotal() + this.getFees() + this.getTax();
    }

    getCount() {
        return this.items.length;
    }

    clear() {
        this.items = [];
        this.saveCart();
    }

    formatPrice(price) {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency', currency: 'EUR', minimumFractionDigits: 0
        }).format(price);
    }
}

window.CartModel = CartModel;
