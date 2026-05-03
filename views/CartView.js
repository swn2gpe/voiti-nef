// =============================================
// View: CartView Ã¢â‚¬â€ Rendu panier & notifications
// =============================================

class CartView {
    constructor(cartModel) {
        this.model = cartModel;
    }

    updateBadge() {
        const countElements = document.querySelectorAll('#cart-count, .cart-badge');
        countElements.forEach(el => {
            el.textContent = this.model.getCount();
            el.style.display = this.model.getCount() > 0 ? 'inline-block' : 'none';
        });
    }

    renderCart() {
        const container = document.getElementById('cart-items-container');
        const emptyCart = document.getElementById('empty-cart');
        const cartContent = document.getElementById('cart-content');

        if (this.model.items.length === 0) {
            if (emptyCart) emptyCart.style.display = 'block';
            if (cartContent) cartContent.style.display = 'none';
            return;
        }

        if (emptyCart) emptyCart.style.display = 'none';
        if (cartContent) cartContent.style.display = 'grid';
        if (!container) return;

        container.innerHTML = this.model.items.map(item => {
            const optionsHtml = (item.options && item.options.length > 0)
                ? `<div class="cart-item-options">
                    <span class="cart-options-label"><i class="fa-solid fa-sliders"></i> Options :</span>
                    ${item.options.map(o => `<span class="cart-option-tag">${SecurityUtils.escapeHtml(o.name)} (+${this.model.formatPrice(o.price)})</span>`).join('')}
                   </div>` : '';

            return `
            <div class="cart-item" data-id="${SecurityUtils.escapeHtml(item.id)}">
                <div class="cart-item-image">
                    <img src="${SecurityUtils.escapeHtml(item.image)}" alt="${SecurityUtils.escapeHtml(item.name)}">
                </div>
                <div class="cart-item-details">
                    <h3>${SecurityUtils.escapeHtml(item.name)}</h3>
                    <p style="color: #666; margin-bottom: 10px;">${SecurityUtils.escapeHtml(item.model)}</p>
                    <div class="cart-item-specs">
                        <span><i class="fa-solid fa-calendar"></i> ${SecurityUtils.escapeHtml(item.year)}</span>
                        <span><i class="fa-solid fa-gas-pump"></i> ${SecurityUtils.escapeHtml(item.fuel)}</span>
                        <span><i class="fa-solid fa-gauge-high"></i> ${SecurityUtils.escapeHtml(item.power)}</span>
                        <span><i class="fa-solid fa-gears"></i> ${SecurityUtils.escapeHtml(item.transmission)}</span>
                    </div>
                    ${optionsHtml}
                </div>
                <div class="cart-item-price">
                    <span class="price">${this.model.formatPrice(item.price)}</span>
                    ${item.basePrice && item.options && item.options.length > 0 ? `<span class="cart-base-price">Base: ${this.model.formatPrice(item.basePrice)}</span>` : ''}
                    <button class="remove-btn" data-remove-id="${SecurityUtils.escapeHtml(item.id)}">
                        <i class="fa-solid fa-trash"></i> Retirer
                    </button>
                </div>
            </div>`;
        }).join('');

        this.renderSummary();
    }

    renderSummary() {
        const subtotalEl = document.getElementById('subtotal');
        const feesEl = document.getElementById('fees');
        const taxEl = document.getElementById('tax');
        const totalEl = document.getElementById('total');

        if (subtotalEl) subtotalEl.textContent = this.model.formatPrice(this.model.getSubtotal());
        if (feesEl) feesEl.textContent = this.model.formatPrice(this.model.getFees());
        if (taxEl) taxEl.textContent = this.model.formatPrice(this.model.getTax());
        if (totalEl) totalEl.textContent = this.model.formatPrice(this.model.getTotal());
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${SecurityUtils.escapeHtml(message)}</span>
        `;
        notification.style.cssText = `
            position: fixed; top: 100px; right: 20px;
            background: ${type === 'success' ? '#27ae60' : '#3498db'};
            color: white; padding: 15px 25px; border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2); z-index: 10000;
            display: flex; align-items: center; gap: 10px;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

window.CartView = CartView;
