// =============================================
// Controller: PaymentController — Paiement et résumé commande
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    const orderItems = document.getElementById('order-items');
    if (!orderItems) return; // Pas sur la page paiement

    const cartModel = (typeof app !== 'undefined' && app?.cartModel) || new CartModel();
    const authModel = (typeof app !== 'undefined' && app?.authModel) || null;

    // === Charger le récapitulatif ===
    loadOrderSummary();

    function loadOrderSummary() {
        const items = cartModel.items;
        if (items.length === 0) { window.location.href = 'panier.html'; return; }

        orderItems.innerHTML = items.map(item => {
            const safeName = SecurityUtils.escapeHtml(item.name);
            const safeModel = SecurityUtils.escapeHtml(item.model);
            return `<div class="order-item">
                <div class="order-item-image"><img src="${SecurityUtils.escapeHtml(item.image)}" alt="${safeName}"></div>
                <div class="order-item-details">
                    <h4>${safeName}</h4>
                    <p style="font-size:0.85rem;color:#666;">${safeModel}</p>
                    <span class="price">${cartModel.formatPrice(item.price)}</span>
                </div>
            </div>`;
        }).join('');

        const subtotal = cartModel.getSubtotal();
        const fees = cartModel.getFees();
        const tax = cartModel.getTax();
        const total = cartModel.getTotal();

        document.getElementById('subtotal').textContent = cartModel.formatPrice(subtotal);
        document.getElementById('fees').textContent = cartModel.formatPrice(fees);
        document.getElementById('tax').textContent = cartModel.formatPrice(tax);
        document.getElementById('total').textContent = cartModel.formatPrice(total);
    }

    // === Formatage carte / expiry ===
    document.getElementById('cardNumber')?.addEventListener('input', function(e) {
        let v = e.target.value.replace(/\s/g, '').replace(/\D/g, '').substring(0, 16);
        e.target.value = v.match(/.{1,4}/g)?.join(' ') || v;
    });

    document.getElementById('expiry')?.addEventListener('input', function(e) {
        let v = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (v.length >= 2) v = v.substring(0, 2) + '/' + v.substring(2);
        e.target.value = v;
    });

    // === Bouton payer ===
    const payBtn = document.querySelector('.pay-btn');
    if (payBtn) payBtn.addEventListener('click', processPayment);

    function processPayment() {
        const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'postal', 'cardNumber', 'expiry', 'cvv'];
        const vals = {};
        for (const f of fields) {
            vals[f] = (document.getElementById(f)?.value || '').trim();
        }

        if (!vals.firstName || !vals.lastName || !vals.email || !vals.phone || !vals.address || !vals.city || !vals.postal) {
            alert('Veuillez remplir tous les champs d\'information personnelle'); return;
        }
        if (!vals.cardNumber || !vals.expiry || !vals.cvv) {
            alert('Veuillez remplir toutes les informations de paiement'); return;
        }
        if (!SecurityUtils.isValidEmail(vals.email)) {
            alert('Veuillez entrer une adresse email valide'); return;
        }
        if (vals.cardNumber.replace(/\s/g, '').length !== 16) {
            alert('Le numéro de carte doit contenir 16 chiffres'); return;
        }
        if (vals.cvv.length !== 3) {
            alert('Le CVV doit contenir 3 chiffres'); return;
        }

        payBtn.disabled = true;
        payBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Traitement en cours...';

        const orderData = {
            customer: {
                firstName: SecurityUtils.clean(vals.firstName),
                lastName:  SecurityUtils.clean(vals.lastName),
                email:     SecurityUtils.clean(vals.email),
                phone:     SecurityUtils.cleanPhone(vals.phone),
                address:   SecurityUtils.clean(vals.address),
                city:      SecurityUtils.clean(vals.city),
                postal:    SecurityUtils.cleanPostal(vals.postal)
            },
            items: cartModel.items,
            total: cartModel.getTotal(),
            date: new Date().toISOString(),
            orderNumber: 'VN' + Date.now()
        };

        if (authModel && authModel.isLoggedIn()) {
            const session = authModel.getSession();
            if (session) orderData.customer.email = orderData.customer.email || session.email;
        }

        localStorage.setItem('last_order', JSON.stringify(orderData));

        if (authModel) {
            const savedOrder = authModel.addOrder(orderData);
            localStorage.setItem('last_order_delivery', JSON.stringify({
                estimatedDelivery: savedOrder.estimatedDelivery,
                deliveryWeeks: savedOrder.deliveryWeeks,
                phases: savedOrder.phases
            }));
        }

        setTimeout(() => {
            cartModel.clear();
            window.location.href = 'confirmation.html';
        }, 2000);
    }
});
