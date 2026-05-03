// =============================================
// Model: AuthModel — Gestion comptes & commandes (localStorage)
// =============================================

class AuthModel {
    constructor() {
        this.USERS_KEY = 'voitinef_users';
        this.SESSION_KEY = 'voitinef_session';
        this.ORDERS_KEY = 'voitinef_orders';
        this.init();
    }

    init() {
        if (!localStorage.getItem(this.USERS_KEY)) {
            localStorage.setItem(this.USERS_KEY, JSON.stringify([]));
        }
        if (!localStorage.getItem(this.ORDERS_KEY)) {
            localStorage.setItem(this.ORDERS_KEY, JSON.stringify([]));
        }
    }

    // ---- Utilitaires ----
    getUsers() {
        return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    }

    saveUsers(users) {
        localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    }

    getOrders() {
        return JSON.parse(localStorage.getItem(this.ORDERS_KEY) || '[]');
    }

    saveOrders(orders) {
        localStorage.setItem(this.ORDERS_KEY, JSON.stringify(orders));
    }

    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const c = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + c;
            hash |= 0;
        }
        return 'h_' + Math.abs(hash).toString(36);
    }

    // ---- Inscription ----
    register({ firstName, lastName, email, phone, password }) {
        const users = this.getUsers();
        firstName = SecurityUtils.clean(firstName);
        lastName = SecurityUtils.clean(lastName);
        email = SecurityUtils.clean(email).toLowerCase();
        phone = SecurityUtils.cleanPhone(phone || '');

        if (!SecurityUtils.isValidEmail(email)) {
            return { success: false, message: 'Adresse email invalide.' };
        }
        const pwErrors = SecurityUtils.validatePassword(password);
        if (pwErrors.length > 0) {
            return { success: false, message: pwErrors.join('. ') + '.' };
        }
        if (users.find(u => u.email.toLowerCase() === email)) {
            return { success: false, message: 'Un compte existe déjà avec cet email.' };
        }

        const newUser = {
            id: 'usr_' + Date.now(),
            firstName, lastName, email, phone: phone || '',
            password: this.hashPassword(password),
            address: '', city: '', postal: '',
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        this.saveUsers(users);
        this.setSession(newUser);
        return { success: true, user: newUser };
    }

    // ---- Connexion ----
    login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (!user) return { success: false, message: 'Aucun compte trouvé avec cet email.' };
        if (user.password !== this.hashPassword(password)) {
            return { success: false, message: 'Mot de passe incorrect.' };
        }
        this.setSession(user);
        return { success: true, user };
    }

    // ---- Session ----
    setSession(user) {
        const session = {
            userId: user.id, email: user.email,
            firstName: user.firstName, lastName: user.lastName,
            loggedAt: new Date().toISOString()
        };
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
    }

    getSession() {
        const data = localStorage.getItem(this.SESSION_KEY);
        return data ? JSON.parse(data) : null;
    }

    isLoggedIn() {
        return this.getSession() !== null;
    }

    getCurrentUser() {
        const session = this.getSession();
        if (!session) return null;
        return this.getUsers().find(u => u.id === session.userId) || null;
    }

    logout() {
        localStorage.removeItem(this.SESSION_KEY);
    }

    // ---- Mise à jour du profil ----
    updateProfile(data) {
        const session = this.getSession();
        if (!session) return false;
        const users = this.getUsers();
        const idx = users.findIndex(u => u.id === session.userId);
        if (idx === -1) return false;

        const cleanData = {};
        if (data.firstName) cleanData.firstName = SecurityUtils.clean(data.firstName);
        if (data.lastName) cleanData.lastName = SecurityUtils.clean(data.lastName);
        if (data.phone) cleanData.phone = SecurityUtils.cleanPhone(data.phone);
        if (data.address) cleanData.address = SecurityUtils.clean(data.address);
        if (data.city) cleanData.city = SecurityUtils.clean(data.city);
        if (data.postal) cleanData.postal = SecurityUtils.cleanPostal(data.postal);

        Object.assign(users[idx], cleanData);
        this.saveUsers(users);

        if (data.firstName || data.lastName) {
            session.firstName = data.firstName || session.firstName;
            session.lastName = data.lastName || session.lastName;
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
        }
        return true;
    }

    // ---- Commandes ----
    addOrder(orderData) {
        const session = this.getSession();
        const orders = this.getOrders();

        const orderDate = new Date(orderData.date);
        const deliveryWeeks = Math.floor(Math.random() * 5) + 4;
        const estimatedDelivery = new Date(orderDate);
        estimatedDelivery.setDate(estimatedDelivery.getDate() + (deliveryWeeks * 7));

        const order = {
            ...orderData,
            userId: session ? session.userId : null,
            userEmail: session ? session.email : orderData.customer?.email || '',
            estimatedDelivery: estimatedDelivery.toISOString(),
            deliveryWeeks,
            status: 'confirmed',
            phases: [
                { name: 'Commande confirmée', icon: 'fa-check-circle', done: true, date: orderData.date },
                { name: 'Préparation du véhicule', icon: 'fa-wrench', done: false, date: null },
                { name: 'Transport maritime', icon: 'fa-ship', done: false, date: null },
                { name: 'Dédouanement', icon: 'fa-file-shield', done: false, date: null },
                { name: 'Prêt pour livraison', icon: 'fa-truck', done: false, date: null },
                { name: 'Livré', icon: 'fa-flag-checkered', done: false, date: null }
            ]
        };
        this.simulateProgress(order);
        orders.push(order);
        this.saveOrders(orders);
        return order;
    }

    simulateProgress(order) {
        const now = new Date();
        const orderDate = new Date(order.date);
        const deliveryDate = new Date(order.estimatedDelivery);
        const totalDuration = deliveryDate - orderDate;
        const elapsed = now - orderDate;
        const progress = Math.min(Math.max(elapsed / totalDuration, 0), 1);

        const phaseDuration = totalDuration / (order.phases.length - 1);
        order.phases.forEach((phase, i) => {
            const phaseStart = orderDate.getTime() + (phaseDuration * i);
            if (now.getTime() >= phaseStart) {
                phase.done = true;
                if (!phase.date) phase.date = new Date(phaseStart).toISOString();
            }
        });

        order.progress = Math.round(progress * 100);
        order.status = progress >= 1 ? 'delivered' : 'in_progress';
        return order;
    }

    getUserOrders() {
        const session = this.getSession();
        if (!session) return [];
        const allOrders = this.getOrders();
        const userOrders = allOrders
            .filter(o => o.userId === session.userId || o.userEmail === session.email)
            .map(o => this.simulateProgress(o));
        // Sauvegarder la progression mise à jour
        this.saveOrders(allOrders);
        return userOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
}

window.AuthModel = AuthModel;
